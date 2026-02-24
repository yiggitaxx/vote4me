import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { hashPassword } from '@/lib/auth/password';

const schema = z.object({ username: z.string().min(3).max(30), email: z.string().email(), password: z.string().min(8) });

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid input' } }, { status: 400 });
  const exists = await prisma.user.findFirst({ where: { OR: [{ email: parsed.data.email }, { username: parsed.data.username }] } });
  if (exists) return NextResponse.json({ error: { message: 'Email or username already used' } }, { status: 409 });
  await prisma.user.create({ data: { ...parsed.data, passwordHash: await hashPassword(parsed.data.password) } });
  return NextResponse.json({ ok: true });
}
