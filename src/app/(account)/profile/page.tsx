import Image from 'next/image';
import { requireUser } from '@/lib/api';
import Link from 'next/link';
export default async function Profile() {
  const u = await requireUser();
  return (
    <section className="panel">
      <h1>{u.fullName}</h1>
      {u.avatarUrl && (
        <Image unoptimized height={450} src={u.avatarUrl} alt="Profile photo" width={100} />
      )}
      <p>
        {u.email} · {u.phone}
      </p>
      <p>Account type: {u.role}</p>
      <p>Identity verification: {u.cnicStatus}</p>
      <Link href="/settings">Edit profile and settings</Link>
      <Link href="/trips">Your trips</Link>
      <Link href={u.role === 'guest' ? '/settings' : '/host'}>
        {u.role === 'guest' ? 'Become a host' : 'Hosting dashboard'}
      </Link>
    </section>
  );
}
