'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
const faqs = [
  {
    question: 'How do I book a stay on StayPak?',
    answer:
      "Search for a destination, select your dates and number of guests, then choose a listing. You can either book instantly (if available) or send a request to the host. Once confirmed, you'll receive a confirmation email and can manage your booking from the Trips page.",
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept JazzCash, EasyPaisa, SafePay, and major credit/debit cards. All payments are processed securely through our payment partners.',
  },
  {
    question: 'Can I cancel my booking?',
    answer:
      "Yes, you can cancel from the Trips page. Refund amounts depend on the listing's cancellation policy (Flexible, Moderate, or Strict) and how far in advance you cancel.",
  },
  {
    question: 'How does CNIC verification work?',
    answer:
      'For security, hosts and guests may need to verify their identity using their CNIC number. We validate the format and may cross-check with our verification partner. Your information is encrypted and never shared publicly.',
  },
  {
    question: 'Is my payment secure?',
    answer:
      'Absolutely. We use industry-standard encryption and work only with regulated Pakistani payment gateways. StayPak never stores your full card or mobile wallet credentials.',
  },
  {
    question: 'How do I become a host?',
    answer:
      'Go to the Host dashboard from your profile, complete your host verification (including CNIC), and create your first listing. Our team reviews new listings to ensure quality and safety.',
  },
];
const topics = [
  {
    title: 'Bookings & Reservations',
    description: 'Learn how to book, modify, or cancel your stay',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
  {
    title: 'Payments & Refunds',
    description: 'Understand pricing, payment methods, and refund policy',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
  {
    title: 'Your Account',
    description: 'Manage your profile, security, and verification',
    icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
  {
    title: 'Hosting on StayPak',
    description: 'List your property and start earning',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
];
export default function Page() {
  const [query, setQuery] = useState('');
  const match = (s: string) => s.toLowerCase().includes(query.toLowerCase());
  return (
    <>
      <h1>Help center</h1>
      <label>
        Search help
        <Input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {topics
        .filter((t) => match(t.title + ' ' + t.description))
        .map((t) => (
          <section key={t.title}>
            <h2>{t.title}</h2>
            <p>{t.description}</p>
          </section>
        ))}
      <h2>Frequently asked questions</h2>
      {faqs
        .filter((f) => match(f.question + ' ' + f.answer))
        .map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      <h2>Still need help?</h2>
      <Link href="/messages">Contact support</Link> · <a href="tel:+923001234567">Call support</a>
    </>
  );
}
