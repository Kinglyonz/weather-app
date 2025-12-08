'use client';

export const ResultsSection: React.FC = () => {
  const results = [
    {
      name: 'Jessica M.',
      before: 'Struggled with back pain',
      after: 'Pain-free & stronger core',
      timeframe: '3 months',
      quote: 'Pink Pilates literally changed my life. The personalized attention and expert guidance helped me achieve results I never thought possible.',
      avatar: '👩‍🦰',
    },
    {
      name: 'Michael R.',
      before: 'No fitness routine',
      after: 'Fit & energized daily',
      timeframe: '4 months',
      quote: 'I was skeptical at first, but Sarah\'s classes are addictive. I\'ve never felt better, and my friends are asking me what I\'m doing!',
      avatar: '👨‍🦱',
    },
    {
      name: 'Amanda T.',
      before: 'Post-pregnancy recovery',
      after: 'Rebuilt confidence & strength',
      timeframe: '6 months',
      quote: 'The instructors understood my journey and created modifications that worked perfectly. Now I\'m stronger than before pregnancy!',
      avatar: '👩‍🦳',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">✨ SUCCESS STORIES</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Real Results From Real Members</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">See the transformations our members have achieved. Your story could be next.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {results.map((result, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 overflow-hidden border border-gray-100">
              {/* Before/After */}
              <div className="bg-gradient-to-r from-pink-100 to-rose-100 p-8">
                <div className="text-6xl text-center mb-4">{result.avatar}</div>
                <div className="flex justify-between text-center text-sm">
                  <div>
                    <p className="text-gray-600 text-xs font-semibold mb-1">BEFORE</p>
                    <p className="font-bold text-gray-900">{result.before}</p>
                  </div>
                  <div className="text-2xl text-pink-600">→</div>
                  <div>
                    <p className="text-gray-600 text-xs font-semibold mb-1">AFTER</p>
                    <p className="font-bold text-gray-900">{result.after}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-pink-200 text-center">
                  <p className="text-xs font-semibold text-pink-600">Transformed in {result.timeframe}</p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">&quot;{result.quote}&quot;</p>
                <p className="font-bold text-gray-900">{result.name}</p>
                <p className="text-sm text-gray-600">Verified Member</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-2xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10k+</div>
              <p className="text-white/80">Active Members</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <p className="text-white/80">Satisfaction Rate</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-white/80">Classes Monthly</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.9★</div>
              <p className="text-white/80">Average Rating</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-700 mb-6">Ready to start your transformation?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl font-bold hover:shadow-lg transition">
              🚀 Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-pink-600 text-pink-600 rounded-xl font-bold hover:bg-pink-50 transition">
              📖 View All Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
