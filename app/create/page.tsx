'use client';

import { FormEvent, useState } from 'react';

async function upload(file: File) {
  const p = await fetch('/api/upload/presign', { method: 'POST', body: JSON.stringify({ filename: file.name, contentType: file.type }) }).then((r) => r.json());
  await fetch(p.url, { method: 'PUT', headers: { 'Content-Type': file.type }, body: file });
  return p.fileUrl as string;
}

export default function CreatePage() {
  const [mode, setMode] = useState<'IMAGE' | 'TEXT'>('IMAGE');
  const [msg, setMsg] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg('Submitting...');
    const fd = new FormData(e.currentTarget);
    let optionAImageUrl: string | undefined;
    let optionBImageUrl: string | undefined;
    if (mode === 'IMAGE') {
      const a = fd.get('optionAImage') as File;
      const b = fd.get('optionBImage') as File;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(a.type) || !['image/jpeg', 'image/png', 'image/webp'].includes(b.type)) {
        setMsg('Only jpg/png/webp allowed');return;
      }
      if (a.size > 5_000_000 || b.size > 5_000_000) { setMsg('Max 5MB per file'); return; }
      optionAImageUrl = await upload(a);
      optionBImageUrl = await upload(b);
    }

    const body = {
      optionType: mode,
      caption: fd.get('caption') || undefined,
      optionALabel: fd.get('optionALabel') || 'A',
      optionBLabel: fd.get('optionBLabel') || 'B',
      optionAText: fd.get('optionAText') || undefined,
      optionBText: fd.get('optionBText') || undefined,
      optionAImageUrl,
      optionBImageUrl,
      bgColor: fd.get('bgColor') || undefined,
      textColor: fd.get('textColor') || undefined
    };

    const res = await fetch('/api/posts', { method: 'POST', body: JSON.stringify(body) });
    setMsg(res.ok ? 'Post submitted for moderation.' : 'Failed to submit post');
  }

  return (
    <form className="card mx-auto max-w-2xl space-y-3" onSubmit={onSubmit}>
      <h1 className="text-2xl font-bold">Create Vote</h1>
      <select value={mode} onChange={(e) => setMode(e.target.value as any)} className="rounded bg-slate-800 p-2">
        <option value="IMAGE">Image A/B</option>
        <option value="TEXT">Text-only A/B</option>
      </select>
      <input name="caption" placeholder="Caption" className="w-full rounded bg-slate-800 p-2" />
      <div className="grid grid-cols-2 gap-2">
        <input name="optionALabel" defaultValue="A" className="rounded bg-slate-800 p-2" />
        <input name="optionBLabel" defaultValue="B" className="rounded bg-slate-800 p-2" />
      </div>
      {mode === 'IMAGE' ? (
        <div className="grid grid-cols-2 gap-2">
          <input name="optionAImage" type="file" accept="image/png,image/jpeg,image/webp" required className="rounded bg-slate-800 p-2" />
          <input name="optionBImage" type="file" accept="image/png,image/jpeg,image/webp" required className="rounded bg-slate-800 p-2" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <textarea name="optionAText" required className="rounded bg-slate-800 p-2" />
          <textarea name="optionBText" required className="rounded bg-slate-800 p-2" />
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <input name="bgColor" type="color" className="h-10 rounded bg-slate-800 p-2" />
        <input name="textColor" type="color" className="h-10 rounded bg-slate-800 p-2" />
      </div>
      <button className="rounded bg-indigo-600 px-4 py-2">Submit</button>
      <p>{msg}</p>
    </form>
  );
}
