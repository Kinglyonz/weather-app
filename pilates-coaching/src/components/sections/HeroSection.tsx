'use client';

import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-pink-50 via-white to-rose-50 py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">✨ Welcome to Pink Pilates</span>
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Body with Modern Pilates
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the power of precision pilates. Build strength, flexibility, and confidence with our expert instructors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href={ROUTES.CLASSES}>
              <Button size="lg" className="shadow-lg hover:shadow-xl">🔥 Explore Classes</Button>
            </Link>
            <Link href={ROUTES.COACHES}>
              <Button variant="outline" size="lg" className="hover:bg-pink-50">
                👥 Meet Our Coaches
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
