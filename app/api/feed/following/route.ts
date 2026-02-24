import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { getFollowingFeed } from '@/lib/services/feed';

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get('cursor') ?? undefined;
  const posts = await getFollowingFeed((session.user as any).id, 10, cursor);
  return NextResponse.json({ items: posts, nextCursor: posts.at(-1)?.id ?? null });
}
