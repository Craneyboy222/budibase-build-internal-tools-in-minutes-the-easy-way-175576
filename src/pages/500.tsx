import Link from 'next/link';

export default function Custom500() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold">500</h1>
      <p className="mt-2 text-xl">Internal Server Error</p>
      <Link href="/">
        <a className="mt-4 text-blue-500">Go back home</a>
      </Link>
    </div>
  );
}
