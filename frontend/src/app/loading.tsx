import Loader from '@/components/loader';
export default function Loading() {
  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 py-8 lg:py-16 flex flex-col items-center justify-center gap-3">
      <Loader></Loader>
    </main>
  );
}
