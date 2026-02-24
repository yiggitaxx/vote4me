import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';
import { voteSchema } from '@/lib/validators/post';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: Request, { params }: { params: { postId: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const userId = (session.user as any).id;
  const rl = rateLimit(`vote:${userId}`, 120, 3600_000);
  if (!rl.allowed) return NextResponse.json({ error: { message: 'Rate limited' } }, { status: 429 });
  const parsed = voteSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid vote choice' } }, { status: 400 });

  const choice = parsed.data.choice;
  await prisma.$transaction(async (tx) => {
    const existing = await tx.vote.findUnique({ where: { postId_userId: { postId: params.postId, userId } } });
    if (!existing) {
      await tx.vote.create({ data: { postId: params.postId, userId, choice } });
      await tx.post.update({ where: { id: params.postId }, data: choice === 'A' ? { votesA: { increment: 1 } } : { votesB: { increment: 1 } } });
      return;
    }

    const canChange = Date.now() - existing.createdAt.getTime() <= 5 * 60_000;
    if (!canChange || existing.choice === choice) return;
    await tx.vote.update({ where: { id: existing.id }, data: { choice } });
    await tx.post.update({
      where: { id: params.postId },
      data: existing.choice === 'A'
        ? { votesA: { decrement: 1 }, votesB: { increment: 1 } }
        : { votesB: { decrement: 1 }, votesA: { increment: 1 } }
    });
  });

  return NextResponse.json({ ok: true });
}
