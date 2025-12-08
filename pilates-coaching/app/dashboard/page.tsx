'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';
import Link from 'next/link';
import { ROUTES } from '@/constants';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(ROUTES.LOGIN);
    }
  }, [isAuthenticated, router]);

  const handleLogout = async () => {
    await logout();
    router.push(ROUTES.HOME);
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}!</h1>
              <p className="text-gray-600 mt-1">Manage your pilates classes and bookings</p>
            </div>
            <div className="flex gap-3">
              <Link href={ROUTES.PROFILE}>
                <Button variant="outline">Edit Profile</Button>
              </Link>
              <Button variant="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-5xl font-bold text-pink-600 mb-2">0</div>
            <h3 className="text-lg font-semibold text-gray-900">Booked Classes</h3>
            <p className="text-gray-600 text-sm">Classes you've registered for</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-5xl font-bold text-pink-600 mb-2">0</div>
            <h3 className="text-lg font-semibold text-gray-900">Completed Classes</h3>
            <p className="text-gray-600 text-sm">Classes you've attended</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-5xl font-bold text-pink-600 mb-2">0</div>
            <h3 className="text-lg font-semibold text-gray-900">Total Hours</h3>
            <p className="text-gray-600 text-sm">Pilates training hours completed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Classes */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Classes</h2>
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">You haven't booked any classes yet</p>
                <Link href={ROUTES.CLASSES}>
                  <Button>Browse Classes</Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-semibold text-gray-900">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="font-semibold text-gray-900">
                  {new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Role</p>
                <p className="font-semibold text-gray-900 capitalize">{user.role}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Link href={ROUTES.PROFILE} className="w-full block">
                <Button variant="outline" className="w-full">
                  Edit Profile
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-gradient-to-r from-pink-50 to-pink-100 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What Would You Like to Do?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href={ROUTES.CLASSES}>
              <button className="w-full p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition text-left">
                <div className="text-2xl mb-2">📚</div>
                <h3 className="font-semibold text-gray-900">Browse Classes</h3>
                <p className="text-sm text-gray-600">Explore all pilates classes</p>
              </button>
            </Link>

            <Link href={ROUTES.COACHES}>
              <button className="w-full p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition text-left">
                <div className="text-2xl mb-2">👥</div>
                <h3 className="font-semibold text-gray-900">Meet Coaches</h3>
                <p className="text-sm text-gray-600">View instructor profiles</p>
              </button>
            </Link>

            <Link href={ROUTES.PROFILE}>
              <button className="w-full p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition text-left">
                <div className="text-2xl mb-2">⚙️</div>
                <h3 className="font-semibold text-gray-900">Settings</h3>
                <p className="text-sm text-gray-600">Manage your account</p>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
