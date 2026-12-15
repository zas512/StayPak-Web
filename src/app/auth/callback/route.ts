import { NextRequest, NextResponse } from 'next/server';
import { apiBase, saveSession } from '@/lib/api';
export async function GET(req: NextRequest) {
  const refreshToken = req.nextUrl.searchParams.get('refreshToken');
  if (refreshToken) {
    const response = await fetch(apiBase + '/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    });
    if (response.ok) {
      await saveSession(await response.json());
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
  return NextResponse.redirect(new URL('/auth/login', req.url));
}
