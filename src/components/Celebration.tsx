import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Trophy, Star, Sparkles } from 'lucide-react';

interface CelebrationProps {
  type: 'achievement' | 'money' | 'level' | 'streak';
  title: string;
  subtitle?: string;
  amount?: number;
  onComplete?: () => void;
}

export default function Celebration({ type, title, subtitle, amount, onComplete }: CelebrationProps) {
  const [visible, setVisible] = useState(true);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; delay: number; color: string }>>([]);

  useEffect(() => {
    // Generate confetti particles
    const particles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      color: ['#D4AF37', '#F4D03F', '#22C55E', '#3B82F6', '#A855F7'][Math.floor(Math.random() * 5)],
    }));
    setConfetti(particles);

    // Auto hide after 3 seconds
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onComplete?.(), 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  const getIcon = () => {
    switch (type) {
      case 'achievement':
        return <Trophy className="w-20 h-20 text-gold-400 animate-success-bounce" />;
      case 'money':
        return (
          <div className="text-5xl font-bold text-green-400 animate-success-bounce">
            +${amount?.toFixed(2)}
          </div>
        );
      case 'level':
        return <Star className="w-20 h-20 text-purple-400 animate-success-bounce" />;
      case 'streak':
        return <span className="text-5xl font-bold text-orange-400 animate-success-bounce">🔥</span>;
      default:
        return <Sparkles className="w-20 h-20 text-gold-400 animate-success-bounce" />;
    }
  };

  const content = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none animate-fade-scale-in">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Confetti */}
      {confetti.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-3 h-3 rounded-sm"
          style={{
            left: `${particle.x}%`,
            bottom: '0',
            backgroundColor: particle.color,
            animation: `confetti 3s ease-out forwards`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center pointer-events-auto">
        {/* Glow ring */}
        <div className="absolute inset-0 -m-10 rounded-full bg-gradient-to-r from-gold-400/20 to-gold-600/20 animate-pulse-glow" />

        {/* Icon */}
        <div className="relative flex items-center justify-center mb-6">
          {getIcon()}
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 animate-slide-in-up">
          {title}
        </h2>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-xl text-gray-300 animate-slide-in-up stagger-1">
            {subtitle}
          </p>
        )}

        {/* Sparkle decorations */}
        <div className="absolute -top-4 -left-4">
          <Sparkles className="w-8 h-8 text-gold-400 animate-float" />
        </div>
        <div className="absolute -bottom-4 -right-4">
          <Sparkles className="w-8 h-8 text-gold-400 animate-float stagger-2" />
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
