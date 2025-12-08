'use client';

import { Button } from '@/components/common/Button';

export const InstructorSpotlight: React.FC = () => {
  const instructors = [
    {
      name: 'Sarah Johnson',
      role: 'Lead Instructor & Founder',
      specialty: 'Mat Pilates & Flow',
      bio: 'With 10+ years of experience, Sarah brings passion and precision to every class. Her signature "Flow & Glow" series has transformed thousands of bodies.',
      stats: '2,847 classes taught',
      avatar: '👩‍🏫',
      featured: true,
    },
    {
      name: 'Maria Gomez',
      role: 'Reformer Specialist',
      specialty: 'Reformer & Strength',
      bio: 'Maria\s innovative approach combines traditional pilates with modern fitness science. Her members love her energy and expert form correction.',
      stats: '1,543 classes taught',
      avatar: '👩‍🏫',
      featured: false,
    },
    {
      name: 'David Chen',
      role: 'Advanced Training Coach',
      specialty: 'Advanced & Recovery',
      bio: 'David specializes in helping advanced practitioners reach new heights. His personalized coaching has helped members achieve their strongest selves.',
      stats: '1,204 classes taught',
      avatar: '👨‍🏫',
      featured: false,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">👩‍🏫 MEET YOUR INSTRUCTORS</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Expert Guidance From Passionate Instructors</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Our certified instructors are dedicated to your transformation. Learn from the best in the industry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <div
              key={index}
              className={`group rounded-2xl overflow-hidden transition duration-300 ${
                instructor.featured
                  ? 'md:col-span-1 md:row-span-2 bg-gradient-to-br from-pink-600 to-rose-600 text-white shadow-2xl'
                  : 'bg-white shadow-lg hover:shadow-xl border border-gray-100'
              }`}
            >
              {/* Avatar section */}
              <div className={`text-9xl flex items-center justify-center py-12 ${
                instructor.featured ? 'bg-white/10' : 'bg-gradient-to-br from-pink-50 to-rose-50'
              }`}>
                {instructor.avatar}
              </div>

              {/* Content */}
              <div className={`p-8 ${!instructor.featured ? 'text-gray-900' : ''}`}>
                <h3 className="text-2xl font-bold mb-1">{instructor.name}</h3>
                <p className={`text-sm mb-3 ${instructor.featured ? 'text-white/80' : 'text-pink-600'} font-semibold`}>
                  {instructor.role}
                </p>

                <div className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold mb-4 ${
                  instructor.featured
                    ? 'bg-white/20 text-white'
                    : 'bg-pink-100 text-pink-700'
                }`}>
                  {instructor.specialty}
                </div>

                <p className={`text-sm leading-relaxed mb-6 ${
                  instructor.featured ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {instructor.bio}
                </p>

                <div className={`text-3xl font-bold mb-6 ${
                  instructor.featured ? 'text-white' : 'text-pink-600'
                }`}>
                  {instructor.stats}
                </div>

                {instructor.featured && (
                  <div className="space-y-3 mb-6 pb-6 border-b border-white/20">
                    <div className="flex items-center gap-2 text-white/90">
                      <span>⭐</span>
                      <span>4.9/5.0 from 847 reviews</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <span>🏆</span>
                      <span>Certified Pilates Instructor</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <span>🌟</span>
                      <span>Founded Pink Pilates Studio</span>
                    </div>
                  </div>
                )}

                <Button
                  size={instructor.featured ? 'lg' : 'md'}
                  variant={instructor.featured ? 'secondary' : 'primary'}
                  className={instructor.featured ? 'w-full bg-white text-pink-600 hover:bg-gray-100' : 'w-full'}
                >
                  {instructor.featured ? '📅 Book with Sarah' : 'View Classes'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '🎯', title: 'Personalized Form Correction', desc: 'Get real-time feedback on your form to maximize results and prevent injury' },
            { icon: '📈', title: 'Progress Tracking', desc: 'Your instructor monitors your progress and adjusts classes to match your level' },
            { icon: '💪', title: 'Expert Guidance', desc: 'All instructors are certified and continually updating their training' },
          ].map((benefit, idx) => (
            <div key={idx} className="text-center p-6 bg-white rounded-2xl border border-pink-100 hover:shadow-lg transition">
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
