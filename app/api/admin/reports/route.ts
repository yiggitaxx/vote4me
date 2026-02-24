import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  const session = await auth();
  if ((session?.user as any)?.role !== 'ADMIN') return NextResponse.json({ error: { message: 'Forbidden' } }, { status: 403 });
  const reports = await prisma.report.findMany({ include: { post: true, user: { select: { username: true } } }, orderBy: { createdAt: 'desc' }, take: 100 });
  return NextResponse.json({ items: reports });
}
