import { BookingList } from '@/components/bookings';
export default async function Page({ searchParams }: PageProps<'/trips'>) {
  const q = await searchParams;
  return (
    <BookingList
      host={false}
      page={Number(q.page) || 1}
      status={typeof q.status === 'string' ? q.status : ''}
    />
  );
}
