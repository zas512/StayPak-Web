'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { apiBase } from './api';
export async function logout() {
  const jar = await cookies();
  const names = ['staypak.session_token', '__Secure-staypak.session_token'];
  const cookie = jar
    .getAll()
    .filter((c) => names.includes(c.name))
    .map((c) => c.name + '=' + c.value)
    .join('; ');
  if (cookie) {
    const response = await fetch(apiBase + '/auth/sign-out', {
      method: 'POST',
      headers: {
        cookie,
        origin: process.env.AUTH_WEB_ORIGIN || 'http://localhost:4200',
        'content-type': 'application/json',
      },
      body: '{}',
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Could not end session. Try again.');
  }
  for (const key of names) jar.delete(key);
  redirect('/auth/login');
}
