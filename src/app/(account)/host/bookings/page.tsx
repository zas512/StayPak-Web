import { BookingList } from '@/components/bookings';
export default async function Page({ searchParams }: PageProps<'/host/bookings'>) {
  const q = await searchParams;
  return (
    <BookingList
      host={true}
      page={Number(q.page) || 1}
      status={typeof q.status === 'string' ? q.status : ''}
    />
  );
}
