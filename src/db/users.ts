import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { userProgress, users, type StoredQuizScore } from './schema.ts';

export interface ProgressPayload {
  bookmarks: string[];
  readGuides: string[];
  checkedItems: Record<string, boolean>;
  bestQuizScore: StoredQuizScore | null;
}

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string | null,
) {
  try {
    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: displayName ?? null,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          displayName: displayName ?? null,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function getUserProgressByUid(uid: string): Promise<ProgressPayload | null> {
  try {
    const rows = await db
      .select({
        bookmarks: userProgress.bookmarks,
        readGuides: userProgress.readGuides,
        checkedItems: userProgress.checkedItems,
        bestQuizScore: userProgress.bestQuizScore,
      })
      .from(userProgress)
      .innerJoin(users, eq(userProgress.userId, users.id))
      .where(eq(users.uid, uid))
      .limit(1);

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];
    return {
      bookmarks: Array.isArray(row.bookmarks) ? row.bookmarks : [],
      readGuides: Array.isArray(row.readGuides) ? row.readGuides : [],
      checkedItems:
        row.checkedItems && typeof row.checkedItems === 'object' ? row.checkedItems : {},
      bestQuizScore: row.bestQuizScore ?? null,
    };
  } catch (error) {
    console.error('Database progress read failed:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function saveUserProgressForUserId(
  userId: number,
  data: ProgressPayload,
): Promise<ProgressPayload> {
  try {
    const now = new Date();
    const result = await db
      .insert(userProgress)
      .values({
        userId,
        bookmarks: data.bookmarks,
        readGuides: data.readGuides,
        checkedItems: data.checkedItems,
        bestQuizScore: data.bestQuizScore,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: userProgress.userId,
        set: {
          bookmarks: data.bookmarks,
          readGuides: data.readGuides,
          checkedItems: data.checkedItems,
          bestQuizScore: data.bestQuizScore,
          updatedAt: now,
        },
      })
      .returning({
        bookmarks: userProgress.bookmarks,
        readGuides: userProgress.readGuides,
        checkedItems: userProgress.checkedItems,
        bestQuizScore: userProgress.bestQuizScore,
      });

    const saved = result[0];
    return {
      bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [],
      readGuides: Array.isArray(saved.readGuides) ? saved.readGuides : [],
      checkedItems:
        saved.checkedItems && typeof saved.checkedItems === 'object' ? saved.checkedItems : {},
      bestQuizScore: saved.bestQuizScore ?? null,
    };
  } catch (error) {
    console.error('Database progress upsert failed:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}
