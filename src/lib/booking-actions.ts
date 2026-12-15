'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { api, requireUser } from './api';
export async function bookStay(listingId: string, _: string, form: FormData) {
  await requireUser();
  const checkIn = String(form.get('checkIn')),
    checkOut = String(form.get('checkOut'));
  if (checkIn >= checkOut) return 'Check-out must be after check-in.';
  let booking;
  try {
    booking = await api<{ id: string }>('/bookings', 'POST', {
      listingId,
      checkIn,
      checkOut,
      guestsCount: Number(form.get('guestsCount')),
    });
  } catch (e) {
    return (e as Error).message;
  }
  redirect('/bookings/' + booking.id);
}
export async function changeBooking(id: string, _: string, f: FormData) {
  await requireUser();
  try {
    await api('/bookings/' + encodeURIComponent(id), 'PATCH', {
      status: f.get('status'),
      cancelReason: f.get('cancelReason') || undefined,
    });
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/bookings/' + id);
  return 'Booking updated.';
}
export async function pay(id: string, _: string, f: FormData) {
  await requireUser();
  let url;
  try {
    const result = await api<{ paymentUrl: string }>(
      '/bookings/' + encodeURIComponent(id) + '/payment',
      'POST',
      { gateway: f.get('gateway') },
    );
    url = new URL(result.paymentUrl);
    if (!['https:', 'http:'].includes(url.protocol)) return 'Invalid payment link.';
  } catch (e) {
    return (e as Error).message;
  }
  redirect(url.href);
}
export async function review(bookingId: string, _: string, f: FormData) {
  await requireUser();
  try {
    await api('/reviews', 'POST', {
      bookingId,
      target: f.get('target'),
      rating: Number(f.get('rating')),
      comment: f.get('comment'),
    });
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/bookings/' + bookingId);
  return 'Review submitted.';
}
