'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function PostDetail({ params }: { params: { postId: string } }) {
  const [post, setPost] = useState<any>(null);
  const [votes, setVotes] = useState({ votesA: 0, votesB: 0 });

  useEffect(() => {
    fetch(`/api/posts/${params.postId}`).then((r) => r.json()).then((d) => {
      setPost(d.post);
      setVotes({ votesA: d.post.votesA, votesB: d.post.votesB });
    });
    const es = new EventSource(`/api/sse/posts/${params.postId}`);
    es.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data) setVotes(data);
    };
    return () => es.close();
  }, [params.postId]);

  if (!post) return <div className="card">Loading...</div>;
  const total = votes.votesA + votes.votesB;
  const aPct = total ? Math.round((votes.votesA / total) * 100) : 0;

  return (
    <section className="space-y-3">
      <article className="card space-y-3">
        <p>@{post.author.username}</p>
        {post.caption ? <p>{post.caption}</p> : null}
        <div className="grid grid-cols-2 gap-2">
          {post.optionType === 'IMAGE' ? (
            <>
              <Image src={post.optionAImageUrl} alt={post.optionAAlt} width={600} height={600} className="rounded" />
              <Image src={post.optionBImageUrl} alt={post.optionBAlt} width={600} height={600} className="rounded" />
            </>
          ) : (
            <><div className="rounded bg-slate-800 p-8">{post.optionAText}</div><div className="rounded bg-slate-800 p-8">{post.optionBText}</div></>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className="rounded bg-indigo-600 p-2" onClick={() => fetch(`/api/posts/${post.id}/vote`, { method: 'POST', body: JSON.stringify({ choice: 'A' }) })}>Vote A</button>
          <button className="rounded bg-fuchsia-600 p-2" onClick={() => fetch(`/api/posts/${post.id}/vote`, { method: 'POST', body: JSON.stringify({ choice: 'B' }) })}>Vote B</button>
        </div>
        <p>{aPct}% A · {100 - aPct}% B · {total} votes</p>
        <button className="text-sm underline" onClick={() => fetch(`/api/posts/${post.id}/report`, { method: 'POST', body: JSON.stringify({ reason: 'SPAM' }) })}>Report</button>
      </article>
    </section>
  );
}
