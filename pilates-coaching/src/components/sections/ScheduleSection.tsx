'use client';

import { useState } from 'react';
import { Button } from '@/components/common/Button';

export const ScheduleSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const schedule = {
    Monday: [
      { time: '6:00 AM', class: 'Morning Flow', instructor: 'Sarah', level: 'Beginner', spots: 5 },
      { time: '9:30 AM', class: 'Reformer Power', instructor: 'Maria', level: 'Intermediate', spots: 3 },
      { time: '5:30 PM', class: 'Evening Stretch', instructor: 'David', level: 'All Levels', spots: 8 },
      { time: '7:00 PM', class: 'Advanced Flow', instructor: 'Sarah', level: 'Advanced', spots: 0 },
    ],
    Tuesday: [
      { time: '7:00 AM', class: 'Core Strength', instructor: 'David', level: 'Intermediate', spots: 2 },
      { time: '10:00 AM', class: 'Beginner Mat', instructor: 'Sarah', level: 'Beginner', spots: 6 },
      { time: '6:00 PM', class: 'Reformer Basics', instructor: 'Maria', level: 'Beginner', spots: 4 },
    ],
    Wednesday: [
      { time: '6:00 AM', class: 'Morning Flow', instructor: 'Sarah', level: 'Beginner', spots: 5 },
      { time: '12:00 PM', class: 'Lunch Time Pilates', instructor: 'David', level: 'All Levels', spots: 10 },
      { time: '5:30 PM', class: 'Advanced Flow', instructor: 'Sarah', level: 'Advanced', spots: 1 },
    ],
    Thursday: [
      { time: '9:00 AM', class: 'Cardio Pilates', instructor: 'Maria', level: 'Intermediate', spots: 7 },
      { time: '5:00 PM', class: 'Flexibility Focus', instructor: 'David', level: 'All Levels', spots: 9 },
      { time: '6:30 PM', class: 'Reformer Challenge', instructor: 'Sarah', level: 'Advanced', spots: 2 },
    ],
    Friday: [
      { time: '6:00 AM', class: 'Power Hour', instructor: 'David', level: 'Intermediate', spots: 4 },
      { time: '10:00 AM', class: 'Beginner Mat', instructor: 'Sarah', level: 'Beginner', spots: 8 },
      { time: '5:00 PM', class: 'Slow Flow', instructor: 'Maria', level: 'All Levels', spots: 6 },
    ],
  };

  const days = Object.keys(schedule);
  const classes = schedule[selectedDay as keyof typeof schedule] || [];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-700';
      case 'Advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-purple-100 text-purple-700';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">📅 THIS WEEK'S SCHEDULE</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Find Your Perfect Class</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose a day and time that works for you. Book instantly with one click.</p>
        </div>

        {/* Day selector */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-3 rounded-xl font-semibold transition duration-300 ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Classes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {classes.map((cls, index) => (
            <div
              key={index}
              className="group p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-gray-100 hover:border-pink-200 hover:shadow-lg transition duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{cls.class}</h3>
                  <p className="text-gray-600">with {cls.instructor}</p>
                </div>
                <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${getLevelColor(cls.level)}`}>
                  {cls.level}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⏰</span>
                  <span className="font-semibold text-gray-900">{cls.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">👥</span>
                  <span className="text-gray-600">
                    {cls.spots > 0 ? (
                      <>
                        <span className="font-semibold text-green-600">{cls.spots} spots</span> available
                      </>
                    ) : (
                      <span className="font-semibold text-red-600">Class Full</span>
                    )}
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                disabled={cls.spots === 0}
                className="w-full"
              >
                {cls.spots > 0 ? '🏃 Book Now' : 'Join Waitlist'}
              </Button>
            </div>
          ))}
        </div>

        {/* CTA for full schedule */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to see more classes?</p>
          <Button size="lg" variant="outline">
            📖 View Full Schedule
          </Button>
        </div>
      </div>
    </section>
  );
};
