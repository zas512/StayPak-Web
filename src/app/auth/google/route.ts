import { redirect } from 'next/navigation';
import { apiBase } from '@/lib/api';
export function GET() {
  redirect((process.env.PUBLIC_API_URL || apiBase) + '/auth/google');
}
