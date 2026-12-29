import type { UserProgress } from '../types.ts';

const MAX_LIST_ITEMS = 200;
const MAX_KEY_LENGTH = 160;
const MAX_CHECKED_ITEMS = 1000;
const MAX_DATE_LENGTH = 40;

export function sanitizeStringList(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of input) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > MAX_KEY_LENGTH) continue;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      result.push(trimmed);
    }
    if (result.length >= MAX_LIST_ITEMS) break;
  }
  return result;
}

export function sanitizeCheckedItems(input: unknown): Record<string, boolean> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<string, boolean> = {};
  let count = 0;
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (count >= MAX_CHECKED_ITEMS) break;
    if (typeof key !== 'string' || !key || key.length > MAX_KEY_LENGTH) continue;
    if (typeof value !== 'boolean') continue;
    if (value) {
      result[key] = true;
      count += 1;
    }
  }
  return result;
}

export function sanitizeQuizScore(
  input: unknown,
): UserProgress['bestQuizScore'] {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const candidate = input as Record<string, unknown>;
  const { score, total, date } = candidate;
  if (
    typeof score !== 'number' ||
    typeof total !== 'number' ||
    !Number.isFinite(score) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    score < 0 ||
    score > total
  ) {
    return null;
  }
  const safeDate =
    typeof date === 'string' && date.trim().length > 0 && date.length <= MAX_DATE_LENGTH
      ? date.trim()
      : new Date().toLocaleDateString('fr-FR');
  return {
    score: Math.floor(score),
    total: Math.floor(total),
    date: safeDate,
  };
}

export function sanitizeUserProgress(input: unknown): UserProgress {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      bookmarks: [],
      readGuides: [],
      checkedItems: {},
      bestQuizScore: null,
    };
  }
  const raw = input as Record<string, unknown>;
  return {
    bookmarks: sanitizeStringList(raw.bookmarks),
    readGuides: sanitizeStringList(raw.readGuides),
    checkedItems: sanitizeCheckedItems(raw.checkedItems),
    bestQuizScore: sanitizeQuizScore(raw.bestQuizScore),
  };
}

export function mergeUserProgress(
  local: UserProgress,
  remote: UserProgress | null,
): UserProgress {
  if (!remote) return sanitizeUserProgress(local);

  const bookmarks = sanitizeStringList([...remote.bookmarks, ...local.bookmarks]);
  const readGuides = sanitizeStringList([...remote.readGuides, ...local.readGuides]);
  const checkedItems: Record<string, boolean> = {
    ...sanitizeCheckedItems(remote.checkedItems),
    ...sanitizeCheckedItems(local.checkedItems),
  };

  let bestQuizScore = remote.bestQuizScore ?? null;
  if (local.bestQuizScore) {
    if (!bestQuizScore) {
      bestQuizScore = local.bestQuizScore;
    } else {
      const localRatio = local.bestQuizScore.score / local.bestQuizScore.total;
      const remoteRatio = bestQuizScore.score / bestQuizScore.total;
      if (localRatio > remoteRatio) {
        bestQuizScore = local.bestQuizScore;
      }
    }
  }

  return sanitizeUserProgress({
    bookmarks,
    readGuides,
    checkedItems,
    bestQuizScore,
  });
}
