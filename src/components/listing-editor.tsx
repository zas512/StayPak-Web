import Image from 'next/image';
import { Field } from './field';
import { ActionForm } from './form';
import type { Listing } from '@/lib/models/listing.model';
import { saveListing, addPhoto, removePhoto, deleteListing } from '@/lib/account-actions';
export function ListingEditor({ listing: l }: { listing?: Listing }) {
  return (
    <section className="panel">
      <h1>{l ? 'Edit listing' : 'Create a listing'}</h1>
      <ActionForm
        action={saveListing.bind(null, l?.id ?? null)}
        submit={l ? 'Save changes' : 'Create draft'}
      >
        <Field label="Title" name="title" required defaultValue={l?.title} />
        <label>
          Description
          <textarea name="description" defaultValue={l?.description} />
        </label>
        <label>
          Property type
          <select name="propertyType" defaultValue={l?.propertyType}>
            {['apartment', 'house', 'room', 'villa'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <Field label="City" name="city" required defaultValue={l?.city} />
        <Field label="Area" name="area" defaultValue={l?.area} />
        <Field label="Street address" name="address" defaultValue={l?.address} />
        <div className="search-grid">
          {(['maxGuests', 'bedrooms', 'bathrooms'] as const).map((k, i) => (
            <Field
              key={k}
              name={k}
              label={['Max. guests', 'Bedrooms', 'Bathrooms'][i]}
              type="number"
              min={1}
              max={i === 0 ? 20 : 10}
              defaultValue={l?.[k] ?? 1}
              required
            />
          ))}
        </div>
        <Field
          label="Nightly price (PKR)"
          name="pricePerNight"
          type="number"
          min={100}
          step=".01"
          defaultValue={l?.pricePerNight}
          required
        />
        <Field
          label="Amenities (comma-separated)"
          name="amenities"
          defaultValue={l?.amenities.join(', ')}
        />
        <label>
          <input type="checkbox" name="instantBook" defaultChecked={l?.instantBook} /> Allow instant
          booking
        </label>
        {l && (
          <label>
            Listing status
            <select name="status" defaultValue={l.status}>
              {['draft', 'active', 'paused'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        )}
      </ActionForm>
      {l && (
        <>
          <h2>Listing photos</h2>
          {l.photos?.map((p) => (
            <form key={p.id} action={removePhoto.bind(null, l.id, p.id)}>
              <Image unoptimized height={450} width={160} src={p.cdnUrl} alt={l.title} />
              <button>Remove photo</button>
            </form>
          ))}
          <ActionForm action={addPhoto.bind(null, l.id)} submit="Add photo">
            <Field label="Photo URL" type="url" name="url" placeholder="https://" required />
            <label>
              <input type="checkbox" name="cover" /> Use as cover
            </label>
          </ActionForm>
          <details>
            <summary>Remove listing</summary>
            <ActionForm action={deleteListing.bind(null, l.id)} submit="Remove listing">
              <label>
                <input type="checkbox" name="confirm" required /> Confirm removal of {l.title}
              </label>
            </ActionForm>
          </details>
        </>
      )}
    </section>
  );
}
