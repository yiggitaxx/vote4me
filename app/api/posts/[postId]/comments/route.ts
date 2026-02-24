import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';
import { z } from 'zod';

const schema = z.object({ content: z.string().min(1).max(300) });

export async function POST(req: Request, { params }: { params: { postId: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid comment' } }, { status: 400 });
  const uid = (session.user as any).id;

  await prisma.$transaction([
    prisma.comment.create({ data: { postId: params.postId, userId: uid, content: parsed.data.content } }),
    prisma.post.update({ where: { id: params.postId }, data: { commentsTotal: { increment: 1 } } })
  ]);
  return NextResponse.json({ ok: true });
}
