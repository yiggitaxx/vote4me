import { z } from 'zod';

export const cursorSchema = z.string().optional();
export const paginationSchema = z.object({
  cursor: cursorSchema,
  limit: z.coerce.number().min(1).max(30).default(10)
});

export const safeTextSchema = z.string().max(400).optional();

const bannedWords = ['slur1', 'slur2'];
export const hasBannedWords = (value?: string | null) => {
  if (!value) return false;
  const normalized = value.toLowerCase();
  return bannedWords.some((word) => normalized.includes(word));
};
