import 'server-only';
import { cookies } from 'next/headers';
import { cache } from 'react';
import { redirect, notFound } from 'next/navigation';
import type { User } from './models/user.model';

export const apiBase = (process.env.STAYPAK_API_URL || 'http://127.0.0.1:3000/api').replace(
  /\/$/,
  '',
);
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export async function api<T>(path: string, method = 'GET', data?: object): Promise<T> {
  const jar = await cookies();
  const cookie = jar
    .getAll()
    .filter((c) => ['staypak.session_token', '__Secure-staypak.session_token'].includes(c.name))
    .map((c) => c.name + '=' + c.value)
    .join('; ');
  const multipart = data instanceof FormData;
  const response = await fetch(apiBase + path, {
    method,
    cache: 'no-store',
    headers: {
      cookie,
      'x-staypak-client': '1',
      ...(data && !multipart ? { 'Content-Type': 'application/json' } : {}),
    },
    body: multipart ? data : JSON.stringify(data),
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw new ApiError(response.status, [detail.message || response.statusText].flat().join('. '));
  }
  const text = await response.text();
  return JSON.parse(text || 'null') as T;
}
export async function resource<T>(path: string) {
  try {
    return await api<T>(path);
  } catch (error) {
    if (error instanceof ApiError && [400, 404].includes(error.status)) notFound();
    throw error;
  }
}
export const currentUser = cache(async () => {
  const jar = await cookies();
  if (!jar.has('staypak.session_token') && !jar.has('__Secure-staypak.session_token')) return null;
  try {
    return await api<User>('/users/me');
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
});
export async function requireUser(host = false) {
  const user = await currentUser();
  if (!user) redirect('/auth/login');
  if (host && user.role === 'guest') redirect('/settings');
  return user;
}
export const money = (value: number) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value);
