import Link from 'next/link';

export default function LandingPage() {
  return (
    <section className="space-y-6 py-14 text-center">
      <h1 className="text-4xl font-extrabold">Can&apos;t decide? Vote4Me.</h1>
      <p className="text-slate-300">Post A vs B choices, get community votes, and settle debates instantly.</p>
      <div className="flex justify-center gap-3">
        <Link href="/signup" className="rounded bg-indigo-600 px-4 py-2">Sign up</Link>
        <Link href="/feed/popular" className="rounded border border-slate-700 px-4 py-2">Explore Popular</Link>
      </div>
    </section>
  );
}
