import Link from 'next/link';
import { resource, requireUser, money } from '@/lib/api';
import type { Booking } from '@/lib/models/booking.model';
import { ActionForm } from '@/components/form';
import { Field } from '@/components/field';
import { changeBooking, pay, review } from '@/lib/booking-actions';
export default async function Page({ params }: PageProps<'/bookings/[id]'>) {
  const { id } = await params;
  const user = await requireUser();
  const b = await resource<Booking>('/bookings/' + encodeURIComponent(id));
  const guest = b.guestId === user.id;
  return (
    <section className="panel">
      <h1>{b.listing?.title || 'Booking details'}</h1>
      <p>
        {b.status} · {b.checkIn.slice(0, 10)} to {b.checkOut.slice(0, 10)} · {b.guestsCount} guests
      </p>
      <h2>Booking total</h2>
      <p>
        {money(b.baseAmount)} + {money(b.serviceFee)} service fee
      </p>
      <strong>
        {money(b.totalAmount)} · {b.paymentStatus}
      </strong>
      <Link href={'/messages/' + id}>Message {guest ? 'host' : 'guest'}</Link>
      {guest && b.paymentStatus === 'unpaid' && b.status !== 'cancelled' && (
        <ActionForm action={pay.bind(null, id)} submit="Continue to payment">
          <label>
            Payment method
            <select name="gateway">
              <option value="jazzcash">JazzCash</option>
              <option value="easypaisa">EasyPaisa</option>
              <option value="safepay">SafePay</option>
            </select>
          </label>
        </ActionForm>
      )}
      {['pending', 'confirmed'].includes(b.status) && (
        <ActionForm action={changeBooking.bind(null, id)} submit="Update booking">
          <label>
            Booking status
            <select name="status">
              <option value="cancelled">Cancel booking</option>
              {!guest && (
                <option value={b.status === 'pending' ? 'confirmed' : 'completed'}>
                  {b.status === 'pending' ? 'Confirm' : 'Complete'} booking
                </option>
              )}
            </select>
          </label>
          <Field label="Cancellation reason" name="cancelReason" />
        </ActionForm>
      )}
      {b.status === 'completed' && (
        <ActionForm action={review.bind(null, id)} submit="Send review">
          <input type="hidden" name="target" value={guest ? 'listing' : 'guest'} />
          <Field label="Rating (1–5)" name="rating" type="number" min={1} max={5} required />
          <label>
            Review
            <textarea name="comment" />
          </label>
        </ActionForm>
      )}
    </section>
  );
}
