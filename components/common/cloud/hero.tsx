'use client';

import Link from 'next/link';
import VantaClouds from './VantaClouds';

export default function Hero() {
  return (
    <VantaClouds>
      <main className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        {/* Page title */}
        <h1 className="text-brand-navy text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          About Us
        </h1>

        {/* Breadcrumb navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mt-4 sm:mt-6"
        >
          <ol className="text-brand-navy flex items-center gap-2 text-base font-medium sm:text-lg md:text-xl">
            
            {/* Home */}
            <li>
              <Link
                href="/"
                className="text-brand-navy transition-colors duration-300 hover:text-brand-gold hover:underline"
              >
                Home
              </Link>
            </li>

            {/* Separator */}
            <li aria-hidden="true">
              &gt;
            </li>

            {/* About Us */}
            <li>
              <Link
                href="/about"
                aria-current="page"
                className="text-brand-navy transition-colors duration-300 hover:text-brand-gold hover:underline"
              >
                About Us
              </Link>
            </li>

          </ol>
        </nav>
      </main>
    </VantaClouds>
  );
}
