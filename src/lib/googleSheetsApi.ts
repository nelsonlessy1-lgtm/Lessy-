import {
  encodeSheetRange,
  isSafeSpreadsheetId,
  parseSpreadsheetRows,
  SALES_TRACKER_HEADERS,
} from '../utils/sheets';

export class SheetsApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export interface DriveSpreadsheetItem {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface SheetTabMeta {
  sheetId: number;
  title: string;
  rowCount?: number;
  columnCount?: number;
}

export interface SpreadsheetMeta {
  spreadsheetId: string;
  title: string;
  tabs: SheetTabMeta[];
}

async function googleJsonFetch<T>(url: string, accessToken: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  });

  if (!res.ok) {
    let message = 'La requête vers Google Sheets a échoué.';
    try {
      const errBody = (await res.json()) as { error?: { message?: string } };
      if (errBody?.error?.message) {
        message = errBody.error.message;
      }
    } catch {
      // Ignore parse error
    }
    throw new SheetsApiError(res.status, message);
  }

  return (await res.json()) as T;
}

export async function listUserSpreadsheets(
  accessToken: string,
  searchTerm = '',
): Promise<DriveSpreadsheetItem[]> {
  const cleanSearch = searchTerm.trim().replace(/['\\]/g, '');
  const qParts = ["mimeType='application/vnd.google-apps.spreadsheet'", 'trashed=false'];
  if (cleanSearch) {
    qParts.push(`name contains '${cleanSearch}'`);
  }
  const params = new URLSearchParams({
    q: qParts.join(' and '),
    pageSize: '25',
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,modifiedTime,webViewLink)',
  });

  const data = await googleJsonFetch<{ files?: DriveSpreadsheetItem[] }>(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    accessToken,
  );
  return Array.isArray(data.files) ? data.files : [];
}

export async function fetchSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string,
): Promise<SpreadsheetMeta> {
  if (!isSafeSpreadsheetId(spreadsheetId)) {
    throw new SheetsApiError(400, 'Identifiant de feuille Google Sheets invalide.');
  }
  const params = new URLSearchParams({
    fields: 'spreadsheetId,properties.title,sheets(properties(sheetId,title,gridProperties(rowCount,columnCount)))',
  });
  const data = await googleJsonFetch<{
    spreadsheetId: string;
    properties?: { title?: string };
    sheets?: {
      properties?: {
        sheetId?: number;
        title?: string;
        gridProperties?: { rowCount?: number; columnCount?: number };
      };
    }[];
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?${params.toString()}`,
    accessToken,
  );

  const tabs: SheetTabMeta[] = (data.sheets ?? []).map((sheet, index) => ({
    sheetId: sheet.properties?.sheetId ?? index,
    title: sheet.properties?.title ?? `Feuille ${index + 1}`,
    rowCount: sheet.properties?.gridProperties?.rowCount,
    columnCount: sheet.properties?.gridProperties?.columnCount,
  }));

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title ?? 'Sans titre',
    tabs,
  };
}

export async function fetchSheetValues(
  accessToken: string,
  spreadsheetId: string,
  tabTitle: string,
): Promise<{ headers: string[]; rows: string[][] }> {
  if (!isSafeSpreadsheetId(spreadsheetId)) {
    throw new SheetsApiError(400, 'Identifiant de feuille Google Sheets invalide.');
  }
  const range = encodeSheetRange(tabTitle, 'A1:Z200');
  const data = await googleJsonFetch<{ values?: unknown }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}`,
    accessToken,
  );
  return parseSpreadsheetRows(data.values);
}

export async function appendSheetRow(
  accessToken: string,
  spreadsheetId: string,
  tabTitle: string,
  values: string[],
): Promise<void> {
  if (!isSafeSpreadsheetId(spreadsheetId)) {
    throw new SheetsApiError(400, 'Identifiant de feuille Google Sheets invalide.');
  }
  const range = encodeSheetRange(tabTitle, 'A1:Z1');
  await googleJsonFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}:append?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ values: [values] }),
    },
  );
}

export async function createSalesTrackerSpreadsheet(
  accessToken: string,
  title: string,
): Promise<SpreadsheetMeta> {
  const safeTitle = title.trim() || 'Lessy — Suivi des ventes en ligne';
  const created = await googleJsonFetch<{
    spreadsheetId: string;
    properties?: { title?: string };
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  }>('https://sheets.googleapis.com/v4/spreadsheets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title: safeTitle },
      sheets: [{ properties: { title: 'Ventes' } }],
    }),
  });

  const firstTab = created.sheets?.[0]?.properties?.title ?? 'Ventes';
  await appendSheetRow(accessToken, created.spreadsheetId, firstTab, SALES_TRACKER_HEADERS);

  return {
    spreadsheetId: created.spreadsheetId,
    title: created.properties?.title ?? safeTitle,
    tabs: [
      {
        sheetId: created.sheets?.[0]?.properties?.sheetId ?? 0,
        title: firstTab,
      },
    ],
  };
}
