'use client';

import { useState, useEffect } from 'react';
import { PilatesClass } from '@/types';
import { pilatesService } from '@/services/pilatesService';
import { ClassCard } from '@/components/common/ClassCard';
import { Button } from '@/components/common/Button';
import { CLASS_LEVELS } from '@/constants';
import { useAuth } from '@/context/AuthContext';

export default function ClassesPage() {
  const { isAuthenticated } = useAuth();
  const [classes, setClasses] = useState<PilatesClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [bookedClasses, setBookedClasses] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    setLoading(true);
    try {
      const allClasses = await pilatesService.getClasses();
      setClasses(allClasses);
    } catch (error) {
      console.error('Failed to load classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClasses = classes.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = !selectedLevel || cls.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleBookClass = async (classId: string) => {
    if (!isAuthenticated) {
      // Redirect to login
      window.location.href = '/login';
      return;
    }

    try {
      // TODO: Call booking API
      setBookedClasses(new Set([...bookedClasses, classId]));
      // Show success message
    } catch (error) {
      console.error('Failed to book class:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-pink-50 to-pink-100 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Our Pilates Classes</h1>
          <p className="text-gray-700">Find the perfect class for your fitness level</p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedLevel === null ? 'primary' : 'outline'}
                onClick={() => setSelectedLevel(null)}
              >
                All Levels
              </Button>
              {Object.values(CLASS_LEVELS).map((level) => (
                <Button
                  key={level}
                  variant={selectedLevel === level ? 'primary' : 'outline'}
                  onClick={() => setSelectedLevel(level)}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading classes...</p>
            </div>
          ) : filteredClasses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No classes found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredClasses.map((pilatesClass) => (
                <ClassCard
                  key={pilatesClass.id}
                  pilatesClass={pilatesClass}
                  onBook={handleBookClass}
                  isBooked={bookedClasses.has(pilatesClass.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
