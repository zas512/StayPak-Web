import './globals.css';
import Link from 'next/link';
import { currentUser } from '@/lib/api';
import { logout } from '@/lib/auth-actions';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: { default: 'StayPak', template: '%s | StayPak' },
  description: 'Find and book stays across Pakistan.',
};
export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="en" className="font-sans">
      <body>
        <header className="border-b">
          <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              StayPak
            </Link>
            <nav className="cluster" aria-label="Main">
              <Link href="/listings">Explore stays</Link>
              {user ? (
                <>
                  <Link href="/trips">Trips</Link>
                  <Link href="/messages">Messages</Link>
                  {user.role !== 'guest' && <Link href="/host">Hosting</Link>}
                  <Link href="/profile">{user.fullName || 'Profile'}</Link>
                  <form action={logout}>
                    <Button variant="outline" size="sm">
                      Sign out
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/auth/login">Sign in</Link>
                  <Button asChild>
                    <Link href="/auth/register">Register</Link>
                  </Button>
                </>
              )}
            </nav>
          </div>
        </header>
        <main className="shell py-10">{children}</main>
        <footer className="border-t">
          <nav className="shell cluster py-6" aria-label="Footer">
            <b>StayPak</b>
            {['help', 'safety', 'terms', 'privacy'].map((p) => (
              <Link key={p} href={'/' + p} className="capitalize">
                {p}
              </Link>
            ))}
          </nav>
        </footer>
      </body>
    </html>
  );
}
