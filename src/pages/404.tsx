import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-2 text-xl">Page Not Found</p>
      <Link href="/">
        <a className="mt-4 text-blue-500">Go back home</a>
      </Link>
    </div>
  );
}
