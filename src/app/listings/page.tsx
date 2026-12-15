import { api } from '@/lib/api';
import { ListingGrid, Pager, SearchForm } from '@/components/listings';
import type { PaginatedListings } from '@/lib/models/listing.model';
export default async function Listings({ searchParams }: PageProps<'/listings'>) {
  const raw = await searchParams;
  const filters = Object.fromEntries(
    Object.entries(raw).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1] !== '',
    ),
  );
  const query = new URLSearchParams();
  for (const key of [
    'city',
    'checkIn',
    'checkOut',
    'minGuests',
    'propertyType',
    'minPrice',
    'maxPrice',
    'instantBook',
    'page',
  ])
    if (filters[key]) query.set(key, filters[key]);
  for (const a of (filters.amenities || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean))
    query.append('amenities', a);
  if (['low', 'high'].includes(filters.order)) {
    query.set('sortBy', 'pricePerNight');
    query.set('sortOrder', filters.order === 'low' ? 'asc' : 'desc');
  }
  const result = await api<PaginatedListings>('/listings?' + query);
  return (
    <>
      <h1>{filters.city ? 'Stays in ' + filters.city : 'Explore stays'}</h1>
      <SearchForm filters={filters} advanced />
      <h2>{result.meta.total} stays</h2>
      <ListingGrid items={result.data} />
      <Pager path="/listings" params={filters} {...result.meta} />
    </>
  );
}
