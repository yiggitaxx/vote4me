import { prisma } from '@/lib/db/prisma';
import { popularScore } from './popular-score';

export async function getPopularFeed(userId: string | undefined, range: '24h' | '7d' | 'all' = 'all', take = 10, cursor?: string) {
  const now = Date.now();
  const minDate = range === '24h' ? new Date(now - 24 * 3600_000) : range === '7d' ? new Date(now - 7 * 24 * 3600_000) : undefined;
  const posts = await prisma.post.findMany({
    where: { status: 'APPROVED', ...(minDate ? { approvedAt: { gte: minDate } } : {}) },
    include: { author: { select: { username: true } } },
    take,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {})
  });
  const sorted = posts
    .map((p) => ({
      ...p,
      score: popularScore(p.votesA + p.votesB, p.commentsTotal, ((now - (p.approvedAt?.getTime() ?? now)) / 3600_000))
    }))
    .sort((a, b) => b.score - a.score);

  return sorted;
}

export async function getFollowingFeed(userId: string, take = 10, cursor?: string) {
  const following = await prisma.follow.findMany({ where: { followerId: userId }, select: { followingId: true } });
  const ids = following.map((f) => f.followingId);
  return prisma.post.findMany({
    where: { status: 'APPROVED', authorId: { in: ids } },
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { username: true } } },
    take,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {})
  });
}
