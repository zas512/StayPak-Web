import Link from 'next/link';
export default function NotFound() {
  return (
    <>
      <h1>Page unavailable</h1>
      <Link href="/listings">Explore stays</Link>
    </>
  );
}
