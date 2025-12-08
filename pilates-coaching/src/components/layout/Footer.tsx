'use client';

import Link from 'next/link';
import { ROUTES } from '@/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 py-12 border-t border-pink-600/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-4">✨ Pink Pilates</h3>
            <p className="text-sm">Transform your body and mind with modern pilates instruction.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={ROUTES.CLASSES} className="hover:text-pink-400 transition">
                  Classes
                </Link>
              </li>
              <li>
                <Link href={ROUTES.COACHES} className="hover:text-pink-400 transition">
                  Coaches
                </Link>
              </li>
              <li>
                <Link href={ROUTES.ABOUT} className="hover:text-pink-400 transition">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={ROUTES.CONTACT} className="hover:text-pink-400 transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@pilatescoach.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Fitness St, City, State</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">&copy; 2025 PilatesCoach. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-pink-400 transition">
              Facebook
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Instagram
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
