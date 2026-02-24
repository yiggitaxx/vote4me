import { describe, expect, it } from 'vitest';

type Vote = { postId: string; userId: string; choice: 'A' | 'B' };

function unique(votes: Vote[], next: Vote) {
  const exists = votes.find((v) => v.postId === next.postId && v.userId === next.userId);
  return !exists;
}

describe('vote uniqueness', () => {
  it('allows first vote only', () => {
    const votes: Vote[] = [{ postId: 'p1', userId: 'u1', choice: 'A' }];
    expect(unique(votes, { postId: 'p1', userId: 'u1', choice: 'B' })).toBe(false);
    expect(unique(votes, { postId: 'p1', userId: 'u2', choice: 'B' })).toBe(true);
  });
});
