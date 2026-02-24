import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/db/prisma';
import { createPostSchema } from '@/lib/validators/post';
import { hasBannedWords } from '@/lib/validators/common';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const id = (session.user as any).id;
  const rl = rateLimit(`post:${id}`, 20, 3600_000);
  if (!rl.allowed) return NextResponse.json({ error: { message: 'Rate limited' } }, { status: 429 });

  const parsed = createPostSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: parsed.error.issues[0].message } }, { status: 400 });
  if (hasBannedWords(parsed.data.caption) || hasBannedWords(parsed.data.optionAText) || hasBannedWords(parsed.data.optionBText)) {
    return NextResponse.json({ error: { message: 'Disallowed words detected' } }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      ...parsed.data,
      authorId: id,
      optionAAlt: parsed.data.optionAAlt ?? 'Option A image',
      optionBAlt: parsed.data.optionBAlt ?? 'Option B image'
    }
  });
  return NextResponse.json({ post });
}
