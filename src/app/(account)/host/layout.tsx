import { requireUser } from '@/lib/api';
import Link from 'next/link';
export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireUser(true);
  return (
    <>
      <nav aria-label="Hosting" className="cluster mb-8">
        <Link href="/host">Dashboard</Link>
        <Link href="/host/listings/new">Create listing</Link>
        <Link href="/host/bookings">Reservations</Link>
      </nav>
      {children}
    </>
  );
}
