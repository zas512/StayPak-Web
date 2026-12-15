'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { api, saveSession } from './api';
import type { AuthTokens } from './models/user.model';
export async function authenticate(mode: 'login' | 'register', _: string, data: FormData) {
  try {
    const tokens = await api<AuthTokens>(
      '/auth/' + mode,
      'POST',
      Object.fromEntries([...data].filter(([k]) => !k.startsWith('$'))),
    );
    await saveSession(tokens);
  } catch (e) {
    return e instanceof Error ? e.message : 'Could not sign in.';
  }
  redirect('/');
}
export async function logout() {
  const jar = await cookies();
  jar.delete('staypak_access');
  jar.delete('staypak_refresh');
  redirect('/');
}
