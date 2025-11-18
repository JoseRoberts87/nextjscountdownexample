import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-5xl text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Next.js</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
          Explore our pages below
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Link
            href="/about"
            className="p-8 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-3">About Us</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Learn more about our company and mission
            </p>
          </Link>

          <Link
            href="/timer"
            className="p-8 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-green-500 dark:hover:border-green-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-3">Timer</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Use our stopwatch timer for tracking time
            </p>
          </Link>

          <Link
            href="/product"
            className="p-8 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-purple-500 dark:hover:border-purple-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-3">Product</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Check out the ZenPod Pro headphones
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
