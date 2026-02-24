import { describe, expect, it } from 'vitest';
import { popularScore } from '@/lib/services/popular-score';

describe('popularScore', () => {
  it('increases with votes', () => {
    expect(popularScore(100, 0, 1)).toBeGreaterThan(popularScore(10, 0, 1));
  });

  it('decays over time', () => {
    expect(popularScore(50, 2, 20)).toBeLessThan(popularScore(50, 2, 1));
  });
});
