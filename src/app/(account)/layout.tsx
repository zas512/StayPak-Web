import { requireUser } from '@/lib/api';
export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return children;
}
