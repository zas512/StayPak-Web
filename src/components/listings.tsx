import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Field } from './field';
import { money } from '@/lib/api';
import type { Listing } from '@/lib/models/listing.model';
export type Filters = Record<string, string>;
export function SearchForm({
  filters = {},
  advanced = false,
}: {
  filters?: Filters;
  advanced?: boolean;
}) {
  return (
    <form action="/listings" className="search-grid">
      <Field
        label="Destination"
        name="city"
        placeholder="City in Pakistan"
        defaultValue={filters.city}
      />
      <Field label="Check-in" name="checkIn" type="date" defaultValue={filters.checkIn} />
      <Field label="Check-out" name="checkOut" type="date" defaultValue={filters.checkOut} />
      <Field
        label="Guests"
        name="minGuests"
        type="number"
        min={1}
        defaultValue={filters.minGuests}
      />
      {advanced && (
        <>
          <label>
            Property type
            <select name="propertyType" defaultValue={filters.propertyType}>
              <option value="">All stays</option>
              {['apartment', 'house', 'room', 'villa'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <Field
            label="Min price (PKR)"
            type="number"
            min="0"
            name="minPrice"
            defaultValue={filters.minPrice}
          />
          <Field
            label="Max price (PKR)"
            type="number"
            min="0"
            name="maxPrice"
            defaultValue={filters.maxPrice}
          />
          <Field
            label="Amenities (comma-separated)"
            name="amenities"
            defaultValue={filters.amenities}
          />
          <label>
            Order by
            <select name="order" defaultValue={filters.order}>
              <option value="new">Newest</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
          <label className="flex gap-2">
            <input
              type="checkbox"
              name="instantBook"
              value="true"
              defaultChecked={filters.instantBook === 'true'}
            />
            Instant book
          </label>
        </>
      )}
      <Button>Search stays</Button>
    </form>
  );
}
export function ListingGrid({ items }: { items: Listing[] }) {
  if (!items.length)
    return (
      <p className="py-6 text-muted-foreground">
        No stays found. Try another city or check back as hosts add properties.
      </p>
    );
  return (
    <div className="listing-grid">
      {items.map((l) => (
        <Card key={l.id}>
          <CardContent>
            <Link href={'/listings/' + l.id}>
              {l.photos?.[0] && (
                <Image
                  unoptimized
                  height={450}
                  className="cover"
                  width={800}
                  src={l.photos[0].cdnUrl}
                  alt={l.title}
                />
              )}
              <h3>{l.title}</h3>
            </Link>
            <p>
              {l.city} · {l.maxGuests} guests
            </p>
            <strong>{money(l.pricePerNight)}</strong> / night
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
export function Pager({
  path,
  params = {},
  page,
  totalPages,
}: {
  path: string;
  params?: Filters;
  page: number;
  totalPages: number;
}) {
  const url = (n: number) => path + '?' + new URLSearchParams({ ...params, page: String(n) });
  return (
    <nav aria-label="Pagination" className="cluster my-6">
      {page > 1 && <Link href={url(page - 1)}>Previous</Link>}
      {totalPages > 1 && (
        <span>
          Page {page} of {totalPages}
        </span>
      )}
      {page < totalPages && <Link href={url(page + 1)}>Next</Link>}
    </nav>
  );
}
