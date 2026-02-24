import { prisma } from '@/lib/db/prisma';
import { PostCard } from '@/components/PostCard';
import { auth } from '@/auth';

export default async function UserPage({ params }: { params: { username: string } }) {
  const user = await prisma.user.findUnique({ where: { username: params.username } });
  if (!user) return <div className="card">User not found.</div>;
  const session = await auth();
  const meId = (session?.user as any)?.id;
  const isFollowing = meId ? !!(await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: meId, followingId: user.id } } })) : false;
  const posts = await prisma.post.findMany({ where: { authorId: user.id, status: 'APPROVED' }, include: { author: { select: { username: true } } }, orderBy: { createdAt: 'desc' } });

  return (
    <section className="space-y-4">
      <div className="card flex items-center justify-between">
        <h1 className="text-2xl font-bold">@{user.username}</h1>
        {meId && meId !== user.id ? (
          <form action={`/api/u/${user.username}/follow`} method="post">
            <button className="rounded bg-indigo-600 px-3 py-2">{isFollowing ? 'Following' : 'Follow'}</button>
          </form>
        ) : null}
      </div>
      {posts.map((post) => <PostCard key={post.id} post={post as any} />)}
    </section>
  );
}
