import Link from 'next/link';
import { SearchForm, ListingGrid } from '@/components/listings';
import { api } from '@/lib/api';
import type { PaginatedListings } from '@/lib/models/listing.model';
export default async function Home() {
  const listings = await api<PaginatedListings>('/listings?limit=6');
  return (
    <>
      <section className="hero">
        <h1>Find your stay in Pakistan</h1>
        <p>Explore homes, rooms and villas across the country.</p>
      </section>
      <SearchForm />
      <h2>Popular destinations</h2>
      <div className="cluster">
        {['Karachi', 'Lahore', 'Islamabad', 'Hunza'].map((city) => (
          <Link key={city} href={'/listings?city=' + city}>
            {city}
          </Link>
        ))}
      </div>
      <div className="cluster justify-between">
        <h2>Explore stays</h2>
        <Link href="/listings">View all stays</Link>
      </div>
      <ListingGrid items={listings.data} />
    </>
  );
}
