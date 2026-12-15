import Link from 'next/link';
import { api, money, requireUser } from '@/lib/api';
import type { PaginatedBookings } from '@/lib/models/booking.model';
import { Pager } from './listings';
export async function BookingList({
  host = false,
  page = 1,
  status = '',
}: {
  host?: boolean;
  page?: number;
  status?: string;
}) {
  const user = await requireUser(host);
  const query = new URLSearchParams({ page: String(page) });
  if (status) query.set('status', status);
  const result = await api<PaginatedBookings>('/bookings?' + query);
  const path = host ? '/host/bookings' : '/trips';
  const items = result.data.filter((b) =>
    host ? b.listing?.host?.id === user.id : b.guestId === user.id,
  );
  return (
    <>
      <h1>{host ? 'Reservations' : 'Your trips'}</h1>
      <nav className="cluster">
        {['', 'pending', 'confirmed', 'cancelled', 'completed'].map((s) => (
          <Link key={s} href={path + (s ? '?status=' + s : '')}>
            {s || 'All'}
          </Link>
        ))}
      </nav>
      {items.map((b) => (
        <article key={b.id} className="row">
          <Link href={'/bookings/' + b.id}>{b.listing?.title || 'Booking details'}</Link>
          <p>
            {b.checkIn.slice(0, 10)} to {b.checkOut.slice(0, 10)} · {b.status} ·{' '}
            {money(b.totalAmount)}
          </p>
        </article>
      ))}
      {!items.length && <p className="row">No bookings to show.</p>}
      <Pager path={path} params={status ? { status } : {}} {...result.meta} />
    </>
  );
}
