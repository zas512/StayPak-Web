import { redirect } from 'next/navigation';
export default async function Page({ params }: PageProps<'/booking/[id]/payment/callback'>) {
  redirect('/bookings/' + encodeURIComponent((await params).id));
}
