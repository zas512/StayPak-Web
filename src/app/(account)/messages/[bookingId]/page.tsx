import Link from 'next/link';
import { resource, requireUser } from '@/lib/api';
import { sendMessage, markRead } from '@/lib/account-actions';
import { ActionForm } from '@/components/form';
import { Pager } from '@/components/listings';
import type { Booking, Message } from '@/lib/models/booking.model';
export default async function Thread({ params, searchParams }: PageProps<'/messages/[bookingId]'>) {
  const { bookingId } = await params;
  const page = Number((await searchParams).page) || 1;
  const user = await requireUser();
  const id = encodeURIComponent(bookingId);
  const [booking, thread] = await Promise.all([
    resource<Booking>('/bookings/' + id),
    resource<{ data: Message[]; meta: { page: number; totalPages: number } }>(
      '/messages?bookingId=' + id + '&page=' + page,
    ),
  ]);
  return (
    <section className="panel">
      <Link href="/messages">All messages</Link>
      <h1>{booking.listing?.title || 'Conversation'}</h1>
      {thread.data
        .toSorted((a, b) => a.sentAt.localeCompare(b.sentAt))
        .map((m) => (
          <article className="row" key={m.id}>
            <b>{m.sender?.fullName}</b>
            <p>{m.body}</p>
            <small>{m.sentAt.slice(0, 16).replace('T', ' ')}</small>
            {!m.isRead && m.senderId !== user.id && (
              <form action={markRead.bind(null, bookingId, m.id)}>
                <button>Mark as read</button>
              </form>
            )}
          </article>
        ))}
      <Pager path={'/messages/' + id} {...thread.meta} />
      <ActionForm action={sendMessage.bind(null, bookingId)} submit="Send message">
        <label>
          Your message
          <textarea name="body" required />
        </label>
      </ActionForm>
    </section>
  );
}
