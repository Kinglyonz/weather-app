'use client';

import { useState, useEffect } from 'react';
import { Coach } from '@/types';
import { pilatesService } from '@/services/pilatesService';

export default function CoachesPage() {
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCoaches();
  }, []);

  const loadCoaches = async () => {
    setLoading(true);
    try {
      const allCoaches = await pilatesService.getCoaches();
      setCoaches(allCoaches);
    } catch (error) {
      console.error('Failed to load coaches:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-pink-50 to-pink-100 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Meet Our Expert Coaches</h1>
          <p className="text-gray-700">Learn from certified pilates instructors</p>
        </div>
      </section>

      {/* Coaches Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading coaches...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coaches.map((coach) => (
                <div key={coach.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="h-48 bg-gradient-to-br from-pink-300 to-pink-500 flex items-center justify-center text-6xl">
                    👩‍🏫
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{coach.name}</h3>

                    <p className="text-gray-600 text-sm mb-4">{coach.bio}</p>

                    <div className="space-y-3 mb-6">
                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">Specialties:</p>
                        <div className="flex flex-wrap gap-2">
                          {coach.specialties.map((specialty) => (
                            <span key={specialty} className="px-3 py-1 bg-pink-100 text-pink-700 text-xs rounded-full">
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between text-sm">
                        <div>
                          <p className="text-gray-700">Experience</p>
                          <p className="font-semibold text-gray-900">{coach.experience} years</p>
                        </div>
                        <div>
                          <p className="text-gray-700">Rating</p>
                          <p className="font-semibold text-yellow-500">
                            ⭐ {coach.rating} ({coach.reviewCount})
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Certifications:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {coach.certification.map((cert) => (
                          <li key={cert}>✓ {cert}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
