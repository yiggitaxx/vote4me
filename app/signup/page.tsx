'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [error, setError] = useState('');
  const router = useRouter();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch('/api/auth/register', { method: 'POST', body: JSON.stringify(Object.fromEntries(fd)) });
    if (!res.ok) {
      setError((await res.json()).error?.message ?? 'Failed');
      return;
    }
    router.push('/login');
  }

  return (
    <form className="card mx-auto max-w-md space-y-3" onSubmit={onSubmit}>
      <h1 className="text-2xl font-bold">Create account</h1>
      <input name="username" required placeholder="username" className="w-full rounded bg-slate-800 p-2" />
      <input name="email" type="email" required placeholder="email" className="w-full rounded bg-slate-800 p-2" />
      <input name="password" type="password" required minLength={8} placeholder="password" className="w-full rounded bg-slate-800 p-2" />
      {error ? <p className="text-rose-400">{error}</p> : null}
      <button className="w-full rounded bg-indigo-600 p-2">Sign up</button>
    </form>
  );
}
