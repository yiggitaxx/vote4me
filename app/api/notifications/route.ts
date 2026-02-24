import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const items = await prisma.notification.findMany({ where: { userId: (session.user as any).id }, orderBy: { createdAt: 'desc' }, take: 20 });
  return NextResponse.json({ items });
}
