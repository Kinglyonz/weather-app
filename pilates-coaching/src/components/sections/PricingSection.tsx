'use client';

import { Button } from '@/components/common/Button';

export const PricingSection: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: '29',
      period: 'month',
      description: 'Perfect for beginners',
      features: [
        'Unlimited classes',
        'Access to all beginner classes',
        '1 monthly private session',
        'Class recordings',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Premium',
      price: '79',
      period: 'month',
      description: 'Most popular choice',
      features: [
        'Unlimited all classes',
        'All difficulty levels',
        '4 monthly private sessions',
        'Priority booking',
        'Class recordings + transcripts',
        'Monthly group challenges',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Elite',
      price: '149',
      period: 'month',
      description: 'For serious practitioners',
      features: [
        'Everything in Premium',
        '8 monthly private sessions',
        'One-on-one coaching',
        'Personalized workout plans',
        'Nutrition guidance',
        'VIP community access',
      ],
      cta: 'Get Started',
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full">💰 PRICING</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose your plan and start your pilates journey today. All plans include a 7-day free trial.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden transition duration-300 ${
                plan.popular
                  ? 'md:scale-105 bg-gradient-to-br from-pink-600 to-rose-600 text-white shadow-2xl'
                  : 'bg-white text-gray-900 shadow-lg hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-yellow-400 text-gray-900 text-center py-2 font-bold">
                  🌟 MOST POPULAR
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-16' : ''}`}>
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : ''}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-white/80' : 'text-gray-600'}`}>{plan.description}</p>

                <div className="mb-8">
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : ''}`}>${plan.price}</span>
                  <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-600'}`}>/{plan.period}</span>
                </div>

                <Button
                  size="lg"
                  variant={plan.popular ? 'secondary' : 'primary'}
                  className={`w-full mb-8 ${plan.popular ? 'bg-white text-pink-600 hover:bg-gray-100' : ''}`}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-xl">✓</span>
                      <span className={`text-sm ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl border border-pink-200">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">❓</span>
            <h3 className="text-2xl font-bold text-gray-900">First time?</h3>
          </div>
          <p className="text-gray-700 mb-4">
            All plans come with a <strong>7-day free trial</strong>. No credit card required. Cancel anytime. Most members stick around because they love the results!
          </p>
          <div className="flex gap-4">
            <div className="text-center flex-1">
              <div className="text-3xl font-bold text-pink-600">10k+</div>
              <div className="text-sm text-gray-600">Active Members</div>
            </div>
            <div className="text-center flex-1">
              <div className="text-3xl font-bold text-pink-600">4.9★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center flex-1">
              <div className="text-3xl font-bold text-pink-600">500+</div>
              <div className="text-sm text-gray-600">Classes Monthly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
