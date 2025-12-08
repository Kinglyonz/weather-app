'use client';

import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';

export const CTASection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-pink-600 via-rose-600 to-red-600 text-white py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Ready to Transform?</h2>
        <p className="text-xl mb-10 max-w-2xl mx-auto opacity-95">
          Start your pilates journey today. Join thousands of clients who've discovered their strongest selves.
        </p>
        <Link href={ROUTES.REGISTER}>
          <Button size="lg" variant="secondary" className="shadow-xl hover:shadow-2xl">
            🚀 Get Started Now
          </Button>
        </Link>
        <p className="text-sm mt-6 opacity-90">✓ First class free • ✓ No credit card required • ✓ Cancel anytime</p>
      </div>
    </section>
  );
};
