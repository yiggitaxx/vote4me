import Image from 'next/image';
import Link from 'next/link';

export type PostCardData = {
  id: string;
  caption: string | null;
  optionType: 'IMAGE' | 'TEXT';
  optionAImageUrl: string | null;
  optionBImageUrl: string | null;
  optionAText: string | null;
  optionBText: string | null;
  optionAAlt: string;
  optionBAlt: string;
  optionALabel: string;
  optionBLabel: string;
  votesA: number;
  votesB: number;
  author: { username: string };
};

export function PostCard({ post }: { post: PostCardData }) {
  const total = post.votesA + post.votesB;
  const aPct = total ? Math.round((post.votesA / total) * 100) : 0;
  const bPct = total ? 100 - aPct : 0;

  return (
    <article className="card space-y-3">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <Link href={`/u/${post.author.username}`}>@{post.author.username}</Link>
        <Link href={`/p/${post.id}`} className="underline">Open</Link>
      </div>
      {post.caption ? <p>{post.caption}</p> : null}
      <div className="grid grid-cols-2 gap-3">
        {post.optionType === 'IMAGE' ? (
          <>
            <Image src={post.optionAImageUrl ?? ''} alt={post.optionAAlt} width={500} height={500} className="h-48 w-full rounded object-cover" />
            <Image src={post.optionBImageUrl ?? ''} alt={post.optionBAlt} width={500} height={500} className="h-48 w-full rounded object-cover" />
          </>
        ) : (
          <>
            <div className="rounded bg-slate-800 p-8">{post.optionAText}</div>
            <div className="rounded bg-slate-800 p-8">{post.optionBText}</div>
          </>
        )}
      </div>
      <div className="text-sm text-slate-300">{post.optionALabel}: {aPct}% · {post.optionBLabel}: {bPct}% · {total} votes</div>
    </article>
  );
}
