import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';
import { reportSchema } from '@/lib/validators/post';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: Request, { params }: { params: { postId: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const userId = (session.user as any).id;
  const rl = rateLimit(`report:${userId}`, 15, 3600_000);
  if (!rl.allowed) return NextResponse.json({ error: { message: 'Rate limited' } }, { status: 429 });
  const parsed = reportSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid report' } }, { status: 400 });

  await prisma.$transaction([
    prisma.report.create({ data: { ...parsed.data, postId: params.postId, userId } }),
    prisma.post.update({ where: { id: params.postId }, data: { reportsTotal: { increment: 1 } } })
  ]);
  return NextResponse.json({ ok: true });
}
