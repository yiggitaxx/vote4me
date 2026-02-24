import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { z } from 'zod';
import { presignUpload } from '@/lib/services/s3';

const schema = z.object({ filename: z.string(), contentType: z.enum(['image/jpeg', 'image/png', 'image/webp']) });

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 });
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: { message: 'Invalid upload input' } }, { status: 400 });
  const key = `${(session.user as any).id}/${Date.now()}-${parsed.data.filename}`;
  return NextResponse.json(await presignUpload(key, parsed.data.contentType));
}
