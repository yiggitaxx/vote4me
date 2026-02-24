'use client';

import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [pending, setPending] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/pending').then((r) => r.json()).then((d) => setPending(d.items ?? []));
    fetch('/api/admin/reports').then((r) => r.json()).then((d) => setReports(d.items ?? []));
  }, []);

  const moderate = async (postId: string, action: 'APPROVE' | 'REJECT') => {
    await fetch('/api/admin/moderate', { method: 'POST', body: JSON.stringify({ postId, action }) });
    setPending((prev) => prev.filter((p) => p.id !== postId));
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Admin Moderation</h1>
      <div className="card space-y-2">
        <h2 className="font-semibold">Pending Posts</h2>
        {pending.map((p) => (
          <div key={p.id} className="flex items-center justify-between border-b border-slate-800 py-2">
            <span>{p.caption || p.id}</span>
            <div className="space-x-2">
              <button onClick={() => moderate(p.id, 'APPROVE')} className="rounded bg-emerald-700 px-3 py-1">Approve</button>
              <button onClick={() => moderate(p.id, 'REJECT')} className="rounded bg-rose-700 px-3 py-1">Reject</button>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 className="font-semibold">Reports</h2>
        {reports.map((r) => <p key={r.id} className="text-sm">{r.reason} by @{r.user.username} on {r.postId}</p>)}
      </div>
    </section>
  );
}
