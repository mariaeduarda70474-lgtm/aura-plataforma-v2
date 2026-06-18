import { useState, useEffect } from 'react';
import { Shield, TrendingUp, Zap, Bot, ChevronRight } from 'lucide-react';

interface OnboardingSlide {
  icon: typeof Shield;
  title: string;
  description: string;
  gradient: string;
}

const slides: OnboardingSlide[] = [
  {
    icon: Shield,
    title: 'Your AI-Powered\nAdvocate',
    description:
      'Meet Aura - the intelligent assistant that fights for your financial rights and recovers money you didn\'t know you lost.',
    gradient: 'from-gold-400 to-gold-600',
  },
  {
    icon: TrendingUp,
    title: 'Recover Hidden\nMoney Instantly',
    description:
      'Automatically detect price increases, hidden fees, and forgotten subscriptions. Watch your money return in real-time.',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    icon: Zap,
    title: 'AI Negotiates\nFor You',
    description:
      'Our AI calls, emails, and negotiates with companies on your behalf. Zero effort required.',
    gradient: 'from-blue-400 to-blue-600',
  },
  {
    icon: Bot,
    title: 'Join 2.8M\nRecoveries',
    description:
      'Join thousands of people who\'ve already recovered millions. Your advocate is waiting.',
    gradient: 'from-purple-400 to-purple-600',
  },
];

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
    const timer = setTimeout(() => setAnimated(false), 500);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const handleNext = () => {
    if (currentSlide === slides.length - 1) {
      onComplete();
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute w-96 h-96 bg-gradient-to-br ${slide.gradient} opacity-10 rounded-full blur-3xl transition-all duration-1000`}
          style={{
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
      </div>

      {/* Skip button */}
      <div className="flex justify-end p-6 relative z-10">
        <button
          onClick={handleSkip}
          className="text-gray-500 hover:text-white transition-colors text-sm font-medium"
        >
          Skip
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        <div
          className={`transform transition-all duration-700 ${
            animated ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <div
            className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${slide.gradient} flex items-center justify-center mb-12 shadow-2xl`}
            style={{
              boxShadow: `0 0 60px ${currentSlide === 0 ? 'rgba(212,175,55,0.3)' : 'rgba(59,130,246,0.3)'}`,
            }}
          >
            <Icon className="w-16 h-16 text-white" />
          </div>
        </div>

        <h1
          className={`text-4xl font-bold text-white text-center mb-6 whitespace-pre-line transition-all duration-500 ${
            animated ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {slide.title}
        </h1>

        <p
          className={`text-gray-400 text-center text-lg leading-relaxed max-w-xs transition-all duration-500 delay-100 ${
            animated ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {slide.description}
        </p>
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mb-8 relative z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-gradient-to-r from-gold-400 to-gold-600'
                : 'w-2 bg-gray-700 hover:bg-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="px-8 mb-6 relative z-10">
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${slide.gradient} transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-8 pb-12 relative z-10">
        <button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-gray-900 font-bold py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-gold-500/30 flex items-center justify-center gap-2"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
