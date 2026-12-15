import { currentUser } from '@/lib/api';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth-form';
export default async function Page() {
  if (await currentUser()) redirect('/');
  return <AuthForm challenge />;
}
