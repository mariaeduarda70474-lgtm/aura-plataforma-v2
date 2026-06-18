import { useState } from 'react';
import {
  ArrowLeft,
  Crown,
  Zap,
  TrendingUp,
  Shield,
  Bell,
  Check,
  Star,
} from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '3 account connections',
      'Basic issue detection',
      'Email support',
      '5 recoveries per month',
    ],
    current: true,
  },
  {
    name: 'Premium',
    price: 29.90,
    period: 'month',
    description: 'Unlock unlimited recovery power',
    features: [
      'Unlimited account connections',
      'AI-powered negotiation',
      'Priority phone support',
      'Unlimited recoveries',
      'Real-time alerts',
      'Advanced analytics',
      'Monthly reports',
    ],
    popular: true,
    current: false,
  },
  {
    name: 'Pro',
    price: 79.90,
    period: 'month',
    description: 'For serious money savers',
    features: [
      'Everything in Premium',
      'Personal finance advisor',
      'White-glove service',
      'Legal assistance',
      'Tax optimization',
      'Investment insights',
      'API access',
    ],
    current: false,
  },
];

export default function MobilePremium({ onBack }: { onBack: () => void }) {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [showBenefits, setShowBenefits] = useState(true);

  const testimonials = [
    {
      name: 'Sarah M.',
      amount: '$120/month',
      quote: 'Premium paid for itself in the first week!',
    },
    {
      name: 'James K.',
      amount: '$340/month',
      quote: 'The AI negotiation is incredible.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-gold-500/20 to-gold-600/10 border-b border-gold-500/30 sticky top-0 z-10">
        <div className="flex items-center gap-4 px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6 text-gold-400" />
            <h1 className="text-white font-semibold text-lg">Aura Premium</h1>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Hero banner */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-gold-500/50">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Recover Up to <span className="text-gold-400">10x More</span>
          </h2>
          <p className="text-gray-400">
            Premium users recover an average of $450/month
          </p>
        </div>

        {/* Benefits showcase */}
        {showBenefits && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">Premium Benefits</h3>
              <button
                onClick={() => setShowBenefits(false)}
                className="text-gold-400 text-sm"
              >
                View Plans
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Zap, label: 'AI Auto-Negotiate', value: '24/7' },
                { icon: TrendingUp, label: 'Avg. Recovery', value: '$450/mo' },
                { icon: Shield, label: 'Success Rate', value: '96%' },
                { icon: Bell, label: 'Response Time', value: '< 1hr' },
              ].map((benefit, i) => (
                <div
                  key={i}
                  className="bg-gray-900/50 border border-gray-800 rounded-xl p-4"
                >
                  <benefit.icon className="w-5 h-5 text-gold-400 mb-2" />
                  <p className="text-white font-semibold text-lg">{benefit.value}</p>
                  <p className="text-gray-500 text-xs">{benefit.label}</p>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/10 border border-green-500/30 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-gold-400 fill-gold-400" />
                <span className="text-white text-sm font-medium">
                  Loved by 12,847 users
                </span>
              </div>
              <div className="space-y-3">
                {testimonials.map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-gold-400 text-xs font-bold">
                        {t.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm mb-1">"{t.quote}"</p>
                      <div className="flex items-center gap-2">
                        <span className="text-white text-xs font-medium">
                          {t.name}
                        </span>
                        <span className="text-green-400 text-xs">
                          Saves {t.amount}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pricing plans */}
        {!showBenefits && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Choose Your Plan</h3>

            {plans.map((plan, i) => (
              <button
                key={i}
                onClick={() => setSelectedPlan(i)}
                className={`relative w-full text-left rounded-2xl p-5 transition-all ${
                  selectedPlan === i
                    ? 'bg-gradient-to-br from-gold-500/20 to-gold-600/10 border-2 border-gold-500'
                    : 'bg-gray-900/50 border border-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 right-4 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">
                      {plan.name}
                    </h4>
                    <p className="text-gray-500 text-sm">{plan.description}</p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedPlan === i
                        ? 'border-gold-500 bg-gold-500'
                        : 'border-gray-600'
                    }`}
                  >
                    {selectedPlan === i && (
                      <Check className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  {plan.price > 0 ? (
                    <>
                      <span className="text-4xl font-bold text-white">
                        ${plan.price}
                      </span>
                      <span className="text-gray-500">/ {plan.period}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-white">Free</span>
                  )}
                </div>

                <ul className="space-y-2">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.current && (
                  <div className="mt-3 flex items-center gap-2 text-blue-400 text-sm">
                    <Check className="w-4 h-4" />
                    Current plan
                  </div>
                )}
              </button>
            ))}

            {/* Subscribe button */}
            <button className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-gray-900 font-bold py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-gold-500/30 flex items-center justify-center gap-2 mt-6">
              <Crown className="w-5 h-5" />
              Upgrade to {plans[selectedPlan].name}
            </button>

            {/* Guarantee */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-center gap-3">
              <Shield className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div className="text-sm">
                <p className="text-white font-medium">30-Day Money Back Guarantee</p>
                <p className="text-gray-400 text-xs">
                  Try Premium risk-free. Cancel anytime.
                </p>
              </div>
            </div>

            {/* Payment methods */}
            <div className="text-center">
              <p className="text-gray-600 text-xs mb-2">Secure payment via</p>
              <div className="flex justify-center gap-3">
                {['Visa', 'MC', 'Amex', 'PayPal'].map((method, i) => (
                  <div
                    key={i}
                    className="px-3 py-1.5 bg-gray-800 rounded text-gray-500 text-xs"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
