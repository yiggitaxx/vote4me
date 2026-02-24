import './globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Link from 'next/link';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const messages = await getMessages();
  return (
    <html lang="en">
      <body>
        <NextIntlClientProvider messages={messages}>
          <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
              <Link href="/" className="text-xl font-bold">Vote4Me</Link>
              <div className="flex gap-4 text-sm">
                <Link href="/feed/popular">Popular</Link>
                <Link href="/feed/following">Following</Link>
                <Link href="/create">Create</Link>
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-5xl p-4">{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
