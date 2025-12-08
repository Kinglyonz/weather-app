'use client';

import { PilatesClass } from '@/types';
import { formatTime, getDayName } from '@/utils/date';
import { Button } from './Button';
import Link from 'next/link';

interface ClassCardProps {
  pilatesClass: PilatesClass;
  onBook?: (classId: string) => void;
  isBooked?: boolean;
}

export const ClassCard: React.FC<ClassCardProps> = ({ pilatesClass, onBook, isBooked }) => {
  const availableSpots = pilatesClass.maxCapacity - pilatesClass.currentBookings;
  const capacityPercent = Math.round((pilatesClass.currentBookings / pilatesClass.maxCapacity) * 100);

  const levelColors = {
    'Beginner': 'bg-green-100 text-green-800',
    'Intermediate': 'bg-yellow-100 text-yellow-800',
    'Advanced': 'bg-red-100 text-red-800',
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-pink-200 overflow-hidden">
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-pink-600 to-rose-600 group-hover:w-full transition duration-300"></div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900">{pilatesClass.name}</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${levelColors[pilatesClass.level]}`}>
            {pilatesClass.level}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4">{pilatesClass.description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">Duration:</span>
            <span className="font-semibold">{pilatesClass.duration} minutes</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">Price:</span>
            <span className="font-semibold text-pink-600">${pilatesClass.price}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">Available Spots:</span>
            <span className="font-semibold">{availableSpots} / {pilatesClass.maxCapacity}</span>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-700 font-semibold mb-2">Schedule:</p>
          <div className="space-y-2">
            {pilatesClass.schedule.map((schedule) => (
              <div key={schedule.id} className="text-sm text-gray-600">
                {getDayName(schedule.dayOfWeek)} • {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-pink-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${capacityPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant={isBooked ? 'secondary' : 'primary'}
            className="flex-1 shadow-md hover:shadow-lg"
            onClick={() => onBook?.(pilatesClass.id)}
            disabled={availableSpots === 0 || isBooked}
          >
            {isBooked ? '✓ Booked' : availableSpots === 0 ? 'Class Full' : '🏃 Book Now'}
          </Button>
          <Link href={`/classes/${pilatesClass.id}`} className="flex-1">
            <Button variant="outline" className="w-full hover:bg-pink-50/70">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
