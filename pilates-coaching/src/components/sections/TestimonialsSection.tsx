'use client';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Emma Wilson',
      role: 'Fitness Enthusiast',
      text: 'PilatesCoach changed my life! I\'ve never felt stronger and more confident. The instructors are amazing!',
      avatar: '👩‍🦰',
    },
    {
      name: 'Michael Johnson',
      role: 'Professional',
      text: 'I started with no experience and now I\'m in the best shape of my life. Highly recommended!',
      avatar: '👨‍💼',
    },
    {
      name: 'Sarah Lee',
      role: 'Athlete',
      text: 'The instructors understand proper form and really care about their students. Best classes in town!',
      avatar: '👩‍🦱',
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">CLIENT LOVE</span>
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-4">Loved by Our Clients</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Join hundreds of satisfied members who've transformed their bodies and lives</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group relative bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-pink-200 overflow-hidden">
              {/* Decorative line */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-pink-600 to-rose-600 group-hover:w-full transition duration-300"></div>
              
              <div className="flex items-center mb-6">
                <span className="text-4xl mr-4">{testimonial.avatar}</span>
                <div>
                  <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic leading-relaxed mb-4">&quot;{testimonial.text}&quot;</p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-lg">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
