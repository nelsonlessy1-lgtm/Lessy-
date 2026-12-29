import {
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Table2,
  Upload,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ALL_GUIDES } from '../data/guides';
import {
  SheetsApiError,
  appendSheetRow,
  createSalesTrackerSpreadsheet,
  fetchSheetValues,
  fetchSpreadsheetMetadata,
  listUserSpreadsheets,
  type DriveSpreadsheetItem,
  type SpreadsheetMeta,
} from '../lib/googleSheetsApi';
import type { UserProgress } from '../types';
import { PROGRESS_SHEET_HEADERS, buildProgressExportRow } from '../utils/sheets';
import { SalesTrackerPanel } from './SalesTrackerPanel';

interface SheetsViewProps {
  workspaceToken: string | null;
  isAuthBusy: boolean;
  authError: string | null;
  progress: UserProgress;
  onReconnect: () => Promise<void>;
  onTokenExpired: () => void;
}

interface PendingAction {
  title: string;
  description: string;
  confirmLabel: string;
  execute: () => Promise<void>;
}

export function SheetsView({
  workspaceToken,
  isAuthBusy,
  authError,
  progress,
  onReconnect,
  onTokenExpired,
}: SheetsViewProps) {
  const [mode, setMode] = useState<'local' | 'google'>('local');
  const [files, setFiles] = useState<DriveSpreadsheetItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedFile, setSelectedFile] = useState<DriveSpreadsheetItem | null>(null);
  const [meta, setMeta] = useState<SpreadsheetMeta | null>(null);
  const [activeTab, setActiveTab] = useState<string>('');
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [newSheetTitle, setNewSheetTitle] = useState('Lessy — Suivi des ventes en ligne');
  const [newRowValues, setNewRowValues] = useState<string[]>([]);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [executingAction, setExecutingAction] = useState(false);

  const handleApiError = useCallback(
    (err: unknown, setter: (msg: string) => void) => {
      if (err instanceof SheetsApiError && err.status === 401) {
        onTokenExpired();
        setter('Votre session Google Sheets a expiré. Cliquez sur « Connecter Google Sheets » pour la renouveler.');
        return;
      }
      if (err instanceof SheetsApiError) {
        setter(err.message);
        return;
      }
      setter('Une erreur est survenue lors de la communication avec Google Sheets.');
    },
    [onTokenExpired],
  );

  const loadFiles = useCallback(
    async (query = '') => {
      if (!workspaceToken) return;
      setLoadingFiles(true);
      setListError(null);
      try {
        const result = await listUserSpreadsheets(workspaceToken, query);
        setFiles(result);
      } catch (err) {
        handleApiError(err, setListError);
      } finally {
        setLoadingFiles(false);
      }
    },
    [workspaceToken, handleApiError],
  );

  useEffect(() => {
    if (workspaceToken) {
      void loadFiles('');
    } else {
      setFiles([]);
      setSelectedFile(null);
      setMeta(null);
      setActiveTab('');
      setHeaders([]);
      setRows([]);
    }
  }, [workspaceToken, loadFiles]);

  const loadTabValues = useCallback(
    async (spreadsheetId: string, tabTitle: string) => {
      if (!workspaceToken || !tabTitle) return;
      setLoadingSheet(true);
      setSheetError(null);
      try {
        const data = await fetchSheetValues(workspaceToken, spreadsheetId, tabTitle);
        setHeaders(data.headers);
        setRows(data.rows);
        setNewRowValues(
          data.headers.length > 0
            ? data.headers.map(() => '')
            : ['', '', '', ''],
        );
      } catch (err) {
        handleApiError(err, setSheetError);
      } finally {
        setLoadingSheet(false);
      }
    },
    [workspaceToken, handleApiError],
  );

  const openSpreadsheet = useCallback(
    async (item: DriveSpreadsheetItem) => {
      if (!workspaceToken) return;
      setSelectedFile(item);
      setStatusMessage(null);
      setSheetError(null);
      setLoadingSheet(true);
      try {
        const sheetMeta = await fetchSpreadsheetMetadata(workspaceToken, item.id);
        setMeta(sheetMeta);
        const firstTab = sheetMeta.tabs[0]?.title ?? '';
        setActiveTab(firstTab);
        if (firstTab) {
          await loadTabValues(item.id, firstTab);
        } else {
          setHeaders([]);
          setRows([]);
          setLoadingSheet(false);
        }
      } catch (err) {
        handleApiError(err, setSheetError);
        setLoadingSheet(false);
      }
    },
    [workspaceToken, handleApiError, loadTabValues],
  );

  const runConfirmedAction = async () => {
    if (!pendingAction) return;
    setExecutingAction(true);
    setStatusMessage(null);
    setSheetError(null);
    try {
      await pendingAction.execute();
      setPendingAction(null);
    } catch (err) {
      handleApiError(err, setSheetError);
      setPendingAction(null);
    } finally {
      setExecutingAction(false);
    }
  };

  const requestCreateSalesSheet = () => {
    if (!workspaceToken) return;
    const cleanTitle = newSheetTitle.trim() || 'Lessy — Suivi des ventes en ligne';
    setPendingAction({
      title: 'Créer une nouvelle feuille Google Sheets ?',
      description: `Un nouveau fichier « ${cleanTitle} » sera créé dans votre Google Drive avec un onglet « Ventes » prêt à suivre vos commandes et bénéfices.`,
      confirmLabel: 'Créer la feuille',
      execute: async () => {
        const created = await createSalesTrackerSpreadsheet(workspaceToken, cleanTitle);
        const newItem: DriveSpreadsheetItem = {
          id: created.spreadsheetId,
          name: created.title,
          webViewLink: `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}`,
        };
        setFiles((prev) => [newItem, ...prev.filter((f) => f.id !== newItem.id)]);
        setSelectedFile(newItem);
        setMeta(created);
        const firstTab = created.tabs[0]?.title ?? 'Ventes';
        setActiveTab(firstTab);
        await loadTabValues(created.spreadsheetId, firstTab);
        setStatusMessage(`Feuille « ${created.title} » créée et prête à utiliser.`);
      },
    });
  };

  const requestAppendRow = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!workspaceToken || !selectedFile || !activeTab) return;
    const cleaned = newRowValues.map((val) => val.trim());
    if (cleaned.every((v) => !v)) {
      setSheetError('Remplissez au moins une case avant d’ajouter la ligne.');
      return;
    }
    setPendingAction({
      title: `Ajouter une ligne dans « ${activeTab} » ?`,
      description: `Cette nouvelle ligne sera ajoutée à la fin de l’onglet « ${activeTab} » du fichier « ${selectedFile.name} ».`,
      confirmLabel: 'Ajouter la ligne',
      execute: async () => {
        await appendSheetRow(workspaceToken, selectedFile.id, activeTab, cleaned);
        await loadTabValues(selectedFile.id, activeTab);
        setStatusMessage('Ligne ajoutée dans votre Google Sheet.');
      },
    });
  };

  const requestExportProgress = () => {
    if (!workspaceToken || !selectedFile || !activeTab) return;
    const exportRow = buildProgressExportRow(progress, ALL_GUIDES.length);
    const shouldAddHeader = headers.length === 0 && rows.length === 0;
    setPendingAction({
      title: 'Exporter votre progression Lessy ?',
      description: `Votre bilan du jour (${exportRow[1]} guides lus, ${exportRow[2]} favoris, ${exportRow[3]} actions cochées) sera ajouté dans l’onglet « ${activeTab} » du fichier « ${selectedFile.name} ».`,
      confirmLabel: 'Exporter maintenant',
      execute: async () => {
        if (shouldAddHeader) {
          await appendSheetRow(workspaceToken, selectedFile.id, activeTab, PROGRESS_SHEET_HEADERS);
        }
        await appendSheetRow(workspaceToken, selectedFile.id, activeTab, exportRow);
        await loadTabValues(selectedFile.id, activeTab);
        setStatusMessage('Votre progression Lessy a été enregistrée dans Google Sheets.');
      },
    });
  };

  const modeSwitcher = (
    <div className="space-y-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Ventes &amp; Tableaux
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
            Suivi de vos ventes en ligne
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Suivez vos commandes et bénéfices directement ici sans aucune erreur de connexion, puis
            exportez votre tableau vers Google Sheets ou Excel en 1 clic.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mode de suivi des ventes"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg w-fit max-w-full shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'local'}
            onClick={() => setMode('local')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'local' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Suivi intégré
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'google'}
            onClick={() => setMode('google')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'google' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Google Sheets (optionnel)
          </button>
        </div>
      </div>
    </div>
  );

  if (mode === 'local') {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {modeSwitcher}
        <SalesTrackerPanel />
      </div>
    );
  }

  if (!workspaceToken) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {modeSwitcher}
        <div className="max-w-4xl bg-surface border border-hairline rounded-lg p-7 sm:p-10 space-y-6">
          <div className="w-12 h-12 rounded-full bg-lapis-soft text-lapis flex items-center justify-center">
            <FileSpreadsheet className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
              Connexion directe (optionnelle)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
              Connecter vos tableaux Google Sheets
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Avec votre permission (et un compte Google autorisé sur le projet), vous pouvez aussi
              ouvrir vos feuilles directement depuis Drive. Sinon, utilisez librement l’onglet{' '}
              <strong className="font-medium text-ink">Suivi intégré</strong> et son export CSV.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void onReconnect()}
              disabled={isAuthBusy}
              className="h-11 px-5 rounded-md bg-ink text-white hover:bg-lapis transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer"
            >
              {isAuthBusy ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
              )}
              {isAuthBusy ? 'Connexion en cours…' : 'Connecter Google Sheets'}
            </button>

            <button
              type="button"
              onClick={() => setMode('local')}
              className="h-11 px-4 rounded-md border border-hairline-strong bg-paper text-ink hover:border-ink transition-colors text-xs font-semibold cursor-pointer"
            >
              Utiliser le suivi intégré
            </button>
          </div>

          <p className="text-xs text-ink-subtle leading-relaxed">
            Par sécurité, l’autorisation Google Sheets reste uniquement en mémoire pendant votre
            visite.
          </p>

          {(authError || listError || sheetError) && (
            <p role="alert" className="text-xs text-[#991B1B]">
              {authError || listError || sheetError}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
      {modeSwitcher}
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-subtle">
            Espace connecté · Google Sheets
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink tracking-tight">
            Vos tableaux Google Sheets
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Choisissez une feuille de calcul Google Sheets pour lire vos données, ajouter une vente
            ou enregistrer votre progression Lessy.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadFiles(searchTerm)}
          disabled={loadingFiles}
          className="inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadingFiles ? 'animate-spin' : ''}`} aria-hidden="true" />
          Actualiser la liste
        </button>
      </div>

      {/* Two-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Files list + create new tracker */}
        <aside className="lg:col-span-4 space-y-6">
          <section className="bg-surface border border-hairline rounded-md p-5 space-y-4">
            <h2 className="font-serif text-lg font-medium text-ink">
              Créer un suivi de ventes
            </h2>
            <input
              type="text"
              value={newSheetTitle}
              onChange={(e) => setNewSheetTitle(e.target.value)}
              placeholder="Nom de votre nouvelle feuille"
              aria-label="Nom de la nouvelle feuille Google Sheets"
              className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
            <button
              type="button"
              onClick={requestCreateSalesSheet}
              className="w-full h-10 px-4 rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Créer la feuille
            </button>
          </section>

          <section className="bg-surface border border-hairline rounded-md p-5 space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void loadFiles(searchTerm);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher un fichier…"
                  className="w-full h-9 pl-9 pr-3 text-sm bg-paper border border-hairline rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-9 px-3 text-xs font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors cursor-pointer"
              >
                OK
              </button>
            </form>

            {listError && (
              <p role="alert" className="text-xs text-[#991B1B] leading-relaxed">
                {listError}
              </p>
            )}

            {loadingFiles ? (
              <div className="py-8 flex items-center justify-center gap-2 text-xs text-ink-muted">
                <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                <span>Chargement de vos feuilles…</span>
              </div>
            ) : files.length === 0 ? (
              <p className="py-6 text-xs text-ink-muted text-center leading-relaxed">
                Aucune feuille Google Sheets trouvée. Créez votre premier tableau juste au-dessus.
              </p>
            ) : (
              <ul className="divide-y divide-hairline max-h-96 overflow-y-auto">
                {files.map((file) => {
                  const selected = selectedFile?.id === file.id;
                  return (
                    <li key={file.id}>
                      <button
                        type="button"
                        onClick={() => void openSpreadsheet(file)}
                        className={`w-full py-3 px-2 text-left rounded transition-colors cursor-pointer flex items-start gap-2.5 ${
                          selected ? 'bg-lapis-soft text-ink' : 'hover:bg-paper'
                        }`}
                      >
                        <Table2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${selected ? 'text-lapis' : 'text-ink-subtle'}`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink truncate">{file.name}</p>
                          {file.modifiedTime && (
                            <p className="text-[11px] text-ink-subtle mt-0.5">
                              Modifié le {new Date(file.modifiedTime).toLocaleDateString('fr-FR')}
                            </p>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>

        {/* Right: Active spreadsheet viewer & editor */}
        <section className="lg:col-span-8 space-y-6">
          {!selectedFile ? (
            <div className="bg-surface border border-hairline rounded-md p-10 text-center space-y-3">
              <FileSpreadsheet className="w-8 h-8 text-ink-subtle mx-auto" aria-hidden="true" />
              <h2 className="font-serif text-xl font-medium text-ink">
                Sélectionnez une feuille Google Sheets
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                Choisissez un fichier dans la liste à gauche ou créez un nouveau tableau de suivi de
                vos ventes en ligne.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Sheet header */}
              <div className="bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-serif text-2xl font-medium text-ink truncate">
                      {meta?.title ?? selectedFile.name}
                    </h2>
                    {activeTab && (
                      <p className="text-xs text-ink-subtle mt-0.5">
                        Onglet actif : <strong className="text-ink">{activeTab}</strong>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={requestExportProgress}
                      disabled={!activeTab || loadingSheet}
                      className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md bg-ink text-white hover:bg-lapis transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      Exporter ma progression
                    </button>
                    <a
                      href={selectedFile.webViewLink || `https://docs.google.com/spreadsheets/d/${selectedFile.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors"
                    >
                      Ouvrir
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Real tab selector from spreadsheet metadata */}
                {meta && meta.tabs.length > 0 && (
                  <div
                    role="tablist"
                    aria-label="Onglets de la feuille"
                    className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg"
                  >
                    {meta.tabs.map((tab) => (
                      <button
                        key={tab.sheetId}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.title}
                        onClick={() => {
                          setActiveTab(tab.title);
                          void loadTabValues(selectedFile.id, tab.title);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          activeTab === tab.title
                            ? 'bg-surface text-ink shadow-sm'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {tab.title}
                      </button>
                    ))}
                  </div>
                )}

                {statusMessage && (
                  <p className="text-xs font-medium text-[#14532D] bg-[#14532D]/5 border border-[#14532D]/20 rounded-md px-3.5 py-2.5">
                    {statusMessage}
                  </p>
                )}

                {sheetError && (
                  <p role="alert" className="text-xs text-[#991B1B] bg-[#991B1B]/5 border border-[#991B1B]/20 rounded-md px-3.5 py-2.5">
                    {sheetError}
                  </p>
                )}
              </div>

              {/* Rows table */}
              <div className="bg-surface border border-hairline rounded-md overflow-hidden">
                {loadingSheet ? (
                  <div className="py-12 flex items-center justify-center gap-2 text-sm text-ink-muted">
                    <Loader2 className="w-4 h-4 animate-spin text-lapis" aria-hidden="true" />
                    <span>Lecture des données…</span>
                  </div>
                ) : headers.length === 0 ? (
                  <div className="p-8 text-center text-sm text-ink-muted">
                    Cet onglet est encore vide. Utilisez le formulaire ci-dessous pour ajouter une
                    première ligne ou exporter votre progression.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-paper border-b border-hairline">
                          {headers.map((header, idx) => (
                            <th
                              key={idx}
                              className="py-3 px-4 text-xs font-semibold text-ink whitespace-nowrap"
                            >
                              {header || `Colonne ${idx + 1}`}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline">
                        {rows.length === 0 ? (
                          <tr>
                            <td
                              colSpan={headers.length}
                              className="py-8 px-4 text-center text-xs text-ink-subtle"
                            >
                              Aucune ligne de données pour le moment sous l’en-tête.
                            </td>
                          </tr>
                        ) : (
                          rows.map((row, rowIdx) => (
                            <tr key={rowIdx} className="hover:bg-paper/60">
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className="py-2.5 px-4 text-xs sm:text-sm text-ink-muted whitespace-nowrap"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Add row form */}
              <form
                onSubmit={requestAppendRow}
                className="bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4"
              >
                <h3 className="font-serif text-lg font-medium text-ink">
                  Ajouter une nouvelle ligne
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {(headers.length > 0 ? headers : ['Colonne 1', 'Colonne 2', 'Colonne 3', 'Colonne 4']).map(
                    (label, idx) => (
                      <label key={idx} className="block space-y-1">
                        <span className="text-[11px] font-medium text-ink-subtle truncate block">
                          {label || `Colonne ${idx + 1}`}
                        </span>
                        <input
                          type="text"
                          value={newRowValues[idx] ?? ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setNewRowValues((prev) => {
                              const next = [...prev];
                              next[idx] = val;
                              return next;
                            });
                          }}
                          className="w-full h-9 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                        />
                      </label>
                    ),
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!activeTab || loadingSheet}
                  className="inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Ajouter dans Google Sheets
                </button>
              </form>
            </div>
          )}
        </section>
      </div>

      {/* Explicit confirmation modal for any Google Sheets mutation */}
      {pendingAction &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheets-confirm-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            onClick={() => !executingAction && setPendingAction(null)}
          >
            <div
              className="w-full max-w-md bg-surface border border-hairline rounded-lg p-6 space-y-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="sheets-confirm-title"
                  className="font-serif text-xl font-medium text-ink"
                >
                  {pendingAction.title}
                </h2>
                <button
                  type="button"
                  onClick={() => !executingAction && setPendingAction(null)}
                  aria-label="Fermer"
                  className="text-ink-subtle hover:text-ink cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {pendingAction.description}
              </p>
              <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={executingAction}
                  onClick={() => setPendingAction(null)}
                  className="h-10 px-4 text-xs font-semibold rounded-md border border-hairline-strong text-ink hover:border-ink transition-colors cursor-pointer disabled:opacity-60"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  disabled={executingAction}
                  onClick={() => void runConfirmedAction()}
                  className="h-10 px-4 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {executingAction && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                  {pendingAction.confirmLabel}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
