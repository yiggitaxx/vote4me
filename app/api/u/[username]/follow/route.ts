import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';

export async function POST(_: Request, { params }: { params: { username: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const me = (session.user as any).id;
  const user = await prisma.user.findUnique({ where: { username: params.username } });
  if (!user) return NextResponse.json({ error: { message: 'Not found' } }, { status: 404 });
  if (user.id === me) return NextResponse.json({ error: { message: 'Cannot follow self' } }, { status: 400 });
  await prisma.follow.upsert({
    where: { followerId_followingId: { followerId: me, followingId: user.id } },
    update: {}, create: { followerId: me, followingId: user.id }
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: Request, { params }: { params: { username: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const me = (session.user as any).id;
  const user = await prisma.user.findUnique({ where: { username: params.username } });
  if (!user) return NextResponse.json({ error: { message: 'Not found' } }, { status: 404 });
  await prisma.follow.deleteMany({ where: { followerId: me, followingId: user.id } });
  return NextResponse.json({ ok: true });
}
