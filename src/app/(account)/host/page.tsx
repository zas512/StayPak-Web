import Link from 'next/link';
import { api, money } from '@/lib/api';
import type { PaginatedListings } from '@/lib/models/listing.model';
import { Pager } from '@/components/listings';
export default async function Host({ searchParams }: PageProps<'/host'>) {
  const page = Number((await searchParams).page) || 1;
  const r = await api<PaginatedListings>('/listings/host/mine?page=' + page);
  return (
    <>
      <h1>Your listings</h1>
      {!r.data.length && <p>Create your first listing to start hosting.</p>}
      {r.data.map((l) => (
        <article key={l.id} className="row">
          <h3>
            <Link href={'/host/listings/' + l.id + '/edit'}>{l.title}</Link>
          </h3>
          <p>
            {l.city} · {l.status} · {money(l.pricePerNight)} / night
          </p>
        </article>
      ))}
      <Pager path="/host" {...r.meta} />
    </>
  );
}
