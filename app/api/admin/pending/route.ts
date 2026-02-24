import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  const session = await auth();
  if ((session?.user as any)?.role !== 'ADMIN') return NextResponse.json({ error: { message: 'Forbidden' } }, { status: 403 });
  const posts = await prisma.post.findMany({ where: { status: 'PENDING' }, include: { author: { select: { username: true } } }, orderBy: { createdAt: 'asc' } });
  return NextResponse.json({ items: posts });
}
