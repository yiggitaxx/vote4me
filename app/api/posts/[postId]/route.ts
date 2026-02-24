import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function GET(_: Request, { params }: { params: { postId: string } }) {
  const post = await prisma.post.findUnique({
    where: { id: params.postId },
    include: {
      author: { select: { username: true } },
      comments: { include: { user: { select: { username: true } } }, orderBy: { createdAt: 'desc' }, take: 20 }
    }
  });
  if (!post) return NextResponse.json({ error: { message: 'Not found' } }, { status: 404 });
  return NextResponse.json({ post });
}
