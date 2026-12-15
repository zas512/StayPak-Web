'use server';
import { api, requireUser } from './api';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
export async function profile(kind: 'details' | 'avatar' | 'cnic', _: string, f: FormData) {
  await requireUser();
  try {
    if (kind === 'details') {
      await api('/users/me', 'PATCH', {
        fullName: f.get('fullName'),
        role: f.get('role'),
        phone: f.get('phone'),
      });
    } else {
      const payload = new FormData(),
        field = kind === 'avatar' ? 'avatar' : 'cnicDoc';
      const file = f.get(field);
      if (!(file instanceof File) || !file.size) return 'Choose a file first.';
      payload.set(field, file);
      if (kind === 'cnic') payload.set('cnicNumber', String(f.get('cnicNumber')));
      await api('/users/me/' + kind, 'POST', payload);
    }
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/', 'layout');
  return 'Changes saved.';
}
export async function removeAccount(_: string, f: FormData) {
  const u = await requireUser();
  if (f.get('confirm') !== u.email) return 'Enter your account email to confirm.';
  try {
    await api('/users/' + u.id, 'DELETE');
  } catch (e) {
    return (e as Error).message;
  }
  const { logout } = await import('./auth-actions');
  await logout();
  return '';
}
export async function sendMessage(bookingId: string, _: string, f: FormData) {
  await requireUser();
  const body = String(f.get('body') || '').trim();
  if (!body) return 'Enter a message.';
  try {
    await api('/messages', 'POST', { bookingId, body });
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/messages/' + bookingId);
  return 'Message sent.';
}
export async function markRead(bookingId: string, messageId: string) {
  await requireUser();
  await api('/messages/' + encodeURIComponent(messageId) + '/read', 'PATCH');
  revalidatePath('/messages/' + bookingId);
}
export async function saveListing(id: string | null, _: string, f: FormData) {
  await requireUser(true);
  const attributes = {
    title: f.get('title'),
    description: f.get('description'),
    city: f.get('city'),
    address: f.get('address'),
    area: f.get('area'),
    propertyType: f.get('propertyType'),
    maxGuests: Number(f.get('maxGuests')),
    bedrooms: Number(f.get('bedrooms')),
    bathrooms: Number(f.get('bathrooms')),
    pricePerNight: Number(f.get('pricePerNight')),
    instantBook: f.has('instantBook'),
    amenities: String(f.get('amenities') || '')
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean),
  };
  let saved;
  try {
    saved = await api<{ id: string }>(
      id ? '/listings/' + encodeURIComponent(id) : '/listings',
      id ? 'PATCH' : 'POST',
      id ? { ...attributes, status: f.get('status') } : attributes,
    );
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/host');
  if (!id) redirect('/host/listings/' + saved.id + '/edit');
  revalidatePath('/host/listings/' + id + '/edit');
  return 'Changes saved.';
}
export async function deleteListing(id: string, _: string, f: FormData) {
  await requireUser(true);
  if (!f.has('confirm')) return 'Confirm removal first.';
  try {
    await api('/listings/' + encodeURIComponent(id), 'DELETE');
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/host');
  redirect('/host');
}
export async function addPhoto(id: string, _: string, f: FormData) {
  await requireUser(true);
  try {
    const url = new URL(String(f.get('url')));
    if (url.protocol !== 'https:') return 'Use an HTTPS photo URL.';
    await api('/listings/' + encodeURIComponent(id) + '/photos', 'POST', {
      s3Key: url.pathname,
      cdnUrl: url.href,
      isCover: f.has('cover'),
    });
  } catch (e) {
    return (e as Error).message;
  }
  revalidatePath('/host/listings/' + id + '/edit');
  return 'Photo added.';
}
export async function removePhoto(id: string, photo: string) {
  await requireUser(true);
  await api(
    '/listings/' + encodeURIComponent(id) + '/photos/' + encodeURIComponent(photo),
    'DELETE',
  );
  revalidatePath('/host/listings/' + id + '/edit');
}
