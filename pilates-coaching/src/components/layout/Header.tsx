'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/constants';

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-pink-100">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href={ROUTES.HOME} className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent hover:from-pink-700 hover:to-rose-700 transition">
          <span className="text-2xl">✨</span> Pink Pilates
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href={ROUTES.CLASSES} className="text-gray-700 hover:text-pink-600 transition">
            Classes
          </Link>
          <Link href={ROUTES.COACHES} className="text-gray-700 hover:text-pink-600 transition">
            Coaches
          </Link>
          <Link href={ROUTES.ABOUT} className="text-gray-700 hover:text-pink-600 transition">
            About
          </Link>
          <Link href={ROUTES.CONTACT} className="text-gray-700 hover:text-pink-600 transition">
            Contact
          </Link>
        </div>

        <div className="flex gap-4 items-center">
          {isAuthenticated ? (
            <>
              <Link href={ROUTES.DASHBOARD} className="text-gray-700 hover:text-pink-600 transition">
                Dashboard
              </Link>
              <span className="text-sm text-gray-600">{user?.name}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href={ROUTES.LOGIN}
                className="px-4 py-2 text-pink-600 border border-pink-600 rounded-lg hover:bg-pink-50 transition"
              >
                Login
              </Link>
              <Link
                href={ROUTES.REGISTER}
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};
