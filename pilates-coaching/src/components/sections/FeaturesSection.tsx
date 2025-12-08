'use client';

import { FEATURES } from '@/constants';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">OUR STRENGTH</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Why Choose Pink Pilates?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Experience the difference that precision, passion, and personal attention makes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <div key={index} className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 hover:border-pink-200">
              <div className="text-6xl mb-6 group-hover:scale-110 transition duration-300">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
