import { PostCard } from '@/components/PostCard';
import { getPopularFeed } from '@/lib/services/feed';

export default async function PopularPage({ searchParams }: { searchParams: { range?: '24h' | '7d' | 'all' } }) {
  const posts = await getPopularFeed(undefined, searchParams.range ?? 'all');
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Popular Feed</h1>
      <div className="flex gap-2 text-sm">
        <a href="?range=24h">24h</a><a href="?range=7d">7d</a><a href="?range=all">All</a>
      </div>
      {posts.length ? posts.map((post) => <PostCard key={post.id} post={post as any} />) : <div className="card">No approved posts yet.</div>}
    </section>
  );
}
