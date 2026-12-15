import { ListingEditor } from '@/components/listing-editor';
import { requireUser, resource } from '@/lib/api';
import type { Listing } from '@/lib/models/listing.model';
import { notFound } from 'next/navigation';
export default async function Page({ params }: PageProps<'/host/listings/[id]/edit'>) {
  const u = await requireUser(true);
  const l = await resource<Listing>('/listings/' + encodeURIComponent((await params).id));
  if (l.hostId !== u.id) notFound();
  return <ListingEditor listing={l} />;
}
