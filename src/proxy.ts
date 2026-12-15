import { NextRequest, NextResponse } from 'next/server';
export async function proxy(request: NextRequest) {
  if (request.cookies.has('staypak_access') || !request.cookies.has('staypak_refresh'))
    return NextResponse.next();
  const base = process.env.STAYPAK_API_URL || 'http://127.0.0.1:3000/api';
  const refresh = await fetch(base + '/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: request.cookies.get('staypak_refresh')?.value }),
    cache: 'no-store',
  });
  if (!refresh.ok) {
    const response = NextResponse.next();
    if (refresh.status === 401) response.cookies.delete('staypak_refresh');
    return response;
  }
  const tokens = await refresh.json();
  request.cookies.set('staypak_access', tokens.accessToken);
  const response = NextResponse.next({ request: { headers: request.headers } });
  const options = {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    secure: process.env.COOKIE_SECURE === 'true',
  };
  response.cookies.set('staypak_access', tokens.accessToken, {
    ...options,
    maxAge: tokens.expiresIn,
  });
  response.cookies.set('staypak_refresh', tokens.refreshToken, { ...options, maxAge: 604800 });
  return response;
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
