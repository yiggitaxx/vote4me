import { auth } from '@/auth';
import { getFollowingFeed } from '@/lib/services/feed';
import { PostCard } from '@/components/PostCard';
import Link from 'next/link';

export default async function FollowingPage() {
  const session = await auth();
  if (!session?.user) return <div className="card">Please <Link href="/login" className="underline">login</Link>.</div>;
  const posts = await getFollowingFeed((session.user as any).id);
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Following Feed</h1>
      {posts.length ? posts.map((post) => <PostCard key={post.id} post={post as any} />) : <div className="card">Follow people to populate your feed.</div>}
    </section>
  );
}
