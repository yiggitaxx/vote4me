import { prisma } from '@/lib/db/prisma';

export async function GET(_: Request, { params }: { params: { postId: string } }) {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const send = async () => {
        const post = await prisma.post.findUnique({ where: { id: params.postId }, select: { votesA: true, votesB: true } });
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(post)}\n\n`));
      };
      await send();
      const interval = setInterval(send, 4000);
      (controller as any)._interval = interval;
    },
    cancel() {
      // @ts-ignore
      clearInterval(this._interval);
    }
  });

  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' }
  });
}
