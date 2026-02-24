'use client';

import { signIn } from 'next-auth/react';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [error, setError] = useState('');
  const router = useRouter();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await signIn('credentials', {
      email: fd.get('email'),
      password: fd.get('password'),
      redirect: false
    });
    if (res?.error) return setError('Invalid credentials');
    router.push('/feed/popular');
  }

  return (
    <form className="card mx-auto max-w-md space-y-3" onSubmit={onSubmit}>
      <h1 className="text-2xl font-bold">Login</h1>
      <input name="email" type="email" required className="w-full rounded bg-slate-800 p-2" />
      <input name="password" type="password" required className="w-full rounded bg-slate-800 p-2" />
      {error ? <p className="text-rose-400">{error}</p> : null}
      <button className="w-full rounded bg-indigo-600 p-2">Log in</button>
    </form>
  );
}
