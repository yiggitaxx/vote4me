import { NextResponse } from 'next/server';
import { getPopularFeed } from '@/lib/services/feed';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get('cursor') ?? undefined;
  const range = (searchParams.get('range') as '24h' | '7d' | 'all') ?? 'all';
  const posts = await getPopularFeed(undefined, range, 10, cursor);
  return NextResponse.json({ items: posts, nextCursor: posts.at(-1)?.id ?? null });
}
