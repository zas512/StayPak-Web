import Image from 'next/image';
import Link from 'next/link';
import { resource, currentUser, money } from '@/lib/api';
import { BookingForm } from '@/components/booking-form';

import type { Listing } from '@/lib/models/listing.model';
export default async function Page({ params }: PageProps<'/listings/[id]'>) {
  const { id } = await params;
  const [l, user] = await Promise.all([
    resource<Listing>('/listings/' + encodeURIComponent(id)),
    currentUser(),
  ]);
  return (
    <>
      <Link href="/listings">All stays</Link>
      <h1>{l.title}</h1>
      <p>
        {l.area} {l.city} · {l.propertyType} · {l.maxGuests} guests
      </p>
      <div className="listing-grid">
        {l.photos?.map((p) => (
          <Image
            unoptimized
            height={450}
            className="cover"
            width={800}
            key={p.id}
            src={p.cdnUrl}
            alt={l.title}
          />
        ))}
      </div>
      <div className="detail-grid">
        <section>
          <h2>About this stay</h2>
          <p>{l.description}</p>
          <p>
            {l.bedrooms} bedrooms · {l.bathrooms} bathrooms
          </p>
          <h2>Amenities</h2>
          <p>{l.amenities.join(', ') || 'Ask your host for details.'}</p>
          <h2>Hosted by {l.host?.fullName}</h2>
        </section>
        <section>
          <h2>{money(l.pricePerNight)} / night</h2>
          {user?.id === l.hostId ? (
            <Link href={'/host/listings/' + id + '/edit'}>Edit listing</Link>
          ) : user ? (
            <BookingForm id={id} price={Number(l.pricePerNight)} maxGuests={l.maxGuests} />
          ) : (
            <Link href="/auth/login">Sign in to book</Link>
          )}
        </section>
      </div>
    </>
  );
}
