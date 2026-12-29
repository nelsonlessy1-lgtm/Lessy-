import { onAuthStateChanged, type User } from 'firebase/auth';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  auth,
  authFetch,
  clearGoogleAccessToken,
  connectGoogleWorkspace,
  getGoogleAccessToken,
  logOut,
  signInWithGoogle,
  subscribeAccessToken,
} from '../lib/firebase';
import type { UserProgress } from '../types';
import { mergeUserProgress, sanitizeUserProgress } from '../utils/progressSync';

export type SyncAuthState = {
  user: User | null;
  authReady: boolean;
  isBusy: boolean;
  errorMessage: string | null;
  workspaceToken: string | null;
  clearWorkspaceToken: () => void;
  signIn: () => Promise<void>;
  connectWorkspace: () => Promise<void>;
  signOutUser: () => Promise<void>;
  pushProgress: (next: UserProgress) => void;
};

export function useCloudSync(
  progress: UserProgress,
  onMergedProgress: (merged: UserProgress) => void,
): SyncAuthState {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [workspaceToken, setWorkspaceToken] = useState<string | null>(() => getGoogleAccessToken());

  useEffect(() => subscribeAccessToken(setWorkspaceToken), []);

  const progressRef = useRef<UserProgress>(progress);
  const syncedUidRef = useRef<string | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const skipNextAutoSaveRef = useRef(false);

  progressRef.current = progress;

  const saveRemote = useCallback(async (payload: UserProgress) => {
    const res = await authFetch('/api/progress', {
      method: 'PUT',
      body: JSON.stringify({ progress: payload }),
    });
    if (!res.ok) {
      throw new Error('sync-failed');
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        syncedUidRef.current = null;
        if (debounceTimerRef.current !== null) {
          window.clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        return;
      }

      if (syncedUidRef.current === nextUser.uid) {
        return;
      }

      setErrorMessage(null);
      setIsBusy(true);
      try {
        const res = await authFetch('/api/progress');
        if (!res.ok) {
          throw new Error('fetch-failed');
        }
        const data = (await res.json()) as { progress?: unknown };
        const remote = data.progress ? sanitizeUserProgress(data.progress) : null;
        const merged = mergeUserProgress(progressRef.current, remote);

        skipNextAutoSaveRef.current = true;
        onMergedProgress(merged);
        syncedUidRef.current = nextUser.uid;
        await saveRemote(merged);
      } catch {
        setErrorMessage('La synchronisation n’a pas abouti. Vos données restent enregistrées sur cet appareil.');
      } finally {
        setIsBusy(false);
      }
    });

    return () => {
      unsubscribe();
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [onMergedProgress, saveRemote]);

  useEffect(() => {
    if (!user || syncedUidRef.current !== user.uid) return;
    if (skipNextAutoSaveRef.current) {
      skipNextAutoSaveRef.current = false;
      return;
    }

    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void saveRemote(progress).catch(() => {
        setErrorMessage('Impossible d’enregistrer les derniers changements pour le moment.');
      });
    }, 600);

    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [progress, user, saveRemote]);

  const signIn = useCallback(async () => {
    setErrorMessage(null);
    setIsBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-blocked') {
        setErrorMessage(
          'Votre navigateur a bloqué la fenêtre de connexion Google. Autorisez les pop-ups puis réessayez.',
        );
      } else {
        setErrorMessage(
          'Connexion annulée ou accès en attente d’autorisation. Si vous voyez « Erreur 403 : access_denied », l’adresse doit être ajoutée comme testeur Google.',
        );
      }
    } finally {
      setIsBusy(false);
    }
  }, []);

  const connectWorkspace = useCallback(async () => {
    setErrorMessage(null);
    setIsBusy(true);
    try {
      await connectGoogleWorkspace();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-blocked') {
        setErrorMessage(
          'Votre navigateur a bloqué la fenêtre Google. Autorisez les pop-ups puis réessayez.',
        );
      } else {
        setErrorMessage(
          'Autorisation Google Workspace refusée ou annulée. Vérifiez que votre compte est autorisé dans la console Google Cloud.',
        );
      }
    } finally {
      setIsBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setErrorMessage(null);
    setIsBusy(true);
    try {
      await logOut();
    } catch {
      setErrorMessage('La déconnexion n’a pas abouti.');
    } finally {
      setIsBusy(false);
    }
  }, []);

  const pushProgress = useCallback(
    (next: UserProgress) => {
      if (!user || syncedUidRef.current !== user.uid) return;
      void saveRemote(next).catch(() => {
        setErrorMessage('Impossible d’enregistrer les derniers changements pour le moment.');
      });
    },
    [user, saveRemote],
  );

  return {
    user,
    authReady,
    isBusy,
    errorMessage,
    workspaceToken,
    clearWorkspaceToken: clearGoogleAccessToken,
    signIn,
    connectWorkspace,
    signOutUser,
    pushProgress,
  };
}
