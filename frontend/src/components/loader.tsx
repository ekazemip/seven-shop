import Image from 'next/image';
export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3" role='status'>
      <Image
        src={'/loading/loader-light-transparent.svg'}
        className="block dark:hidden w-64 h-64"
        width={64}
        height={64}
        alt=""
      ></Image>
      <Image
        src={'/loading/loader-dark-transparent.svg'}
        className="hidden dark:block w-64 h-64"
        width={64}
        height={64}
        alt=""
      ></Image>
      <p>درحال بارگذاری...</p>
    </div>
  );
}
