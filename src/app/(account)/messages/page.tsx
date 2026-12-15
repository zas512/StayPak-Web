import Link from 'next/link';
import { api } from '@/lib/api';
import type { Conversation } from '@/lib/models/booking.model';
export default async function Messages() {
  const items = await api<Conversation[]>('/messages/conversations');
  return (
    <>
      <h1>Messages</h1>
      {items.map((c) => (
        <article className="row" key={c.bookingId}>
          <Link href={'/messages/' + c.bookingId}>
            <h3>
              {c.otherUser.fullName} · {c.listing.title}
            </h3>
          </Link>
          <p>
            {c.lastMessage?.body || 'Start a conversation'} {c.unreadCount > 0 && ' · Unread'}
          </p>
        </article>
      ))}
      {!items.length && <p>Your booking conversations will appear here.</p>}
    </>
  );
}
