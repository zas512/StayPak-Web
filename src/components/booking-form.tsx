'use client';
import { useState } from 'react';
import { ActionForm } from './form';
import { Field } from './field';
import { bookStay } from '@/lib/booking-actions';
export function BookingForm({
  id,
  price,
  maxGuests,
}: {
  id: string;
  price: number;
  maxGuests: number;
}) {
  const [arrival, setArrival] = useState(''),
    [departure, setDeparture] = useState('');
  const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
  const base = nights * price,
    fee = Math.min(5000, Math.max(500, Math.round(base * 0.1)));
  const format = (n: number) =>
    new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(n);
  return (
    <ActionForm action={bookStay.bind(null, id)} submit="Request booking">
      <Field
        label="Check-in"
        type="date"
        name="checkIn"
        required
        value={arrival}
        onChange={(e) => setArrival(e.target.value)}
      />
      <Field
        label="Check-out"
        type="date"
        name="checkOut"
        required
        value={departure}
        min={arrival || undefined}
        onChange={(e) => setDeparture(e.target.value)}
      />
      <Field
        label="Guests"
        type="number"
        name="guestsCount"
        min={1}
        max={maxGuests}
        defaultValue={1}
        required
      />
      {nights > 0 && (
        <div aria-live="polite">
          <p>
            {nights} nights · {format(base)}
          </p>
          <p>Service fee · {format(fee)}</p>
          <strong>Total · {format(base + fee)}</strong>
        </div>
      )}
    </ActionForm>
  );
}
