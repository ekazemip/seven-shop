'use client';

import Button from '@/components/ui/button';

export default function LoadingError() {
  return (
    <div className='flex flex-col items-center p-40 justify-center'>
      <h1 className='text-4xl p-10'>بارگذاری صفحه با مشکل روبرو شد!</h1>
      <Button className='text-2xl w-[200px] h-[100px]' onClick={() => window.location.reload()}>تلاش دوباره</Button>
    </div>
  );
}
