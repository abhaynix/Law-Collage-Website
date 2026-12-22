import Link from 'next/link';
import T from '@/i18n/T';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-800 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4"><T k="404.title" /></h2>
        <p className="text-gray-600 mb-8">
          <T k="404.body" />
        </p>
        <Link 
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          <T k="404.home" />
        </Link>
      </div>
    </div>
  );
}
