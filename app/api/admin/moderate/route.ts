import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';
import { z } from 'zod';

const schema = z.object({ postId: z.string(), action: z.enum(['APPROVE', 'REJECT']), reason: z.string().max(200).optional() });

export async function POST(req: Request) {
  const session = await auth();
  if ((session?.user as any)?.role !== 'ADMIN') return NextResponse.json({ error: { message: 'Forbidden' } }, { status: 403 });
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid input' } }, { status: 400 });

  const status = parsed.data.action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
  const post = await prisma.post.update({
    where: { id: parsed.data.postId },
    data: { status, moderationNote: parsed.data.reason, approvedAt: status === 'APPROVED' ? new Date() : null }
  });
  await prisma.notification.create({
    data: {
      userId: post.authorId,
      type: status === 'APPROVED' ? 'MODERATION_APPROVED' : 'MODERATION_REJECTED',
      message: status === 'APPROVED' ? 'Your post was approved.' : `Your post was rejected: ${parsed.data.reason ?? 'No reason given'}`
    }
  });
  return NextResponse.json({ ok: true });
}
