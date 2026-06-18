import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, AlertTriangle, Info, Trophy, Flame } from 'lucide-react';

interface ToastProps {
  id: string;
  type: 'success' | 'alert' | 'info' | 'achievement' | 'streak';
  title: string;
  description?: string;
  amount?: number;
  onClose: (id: string) => void;
}

export default function NotificationToast({ id, type, title, description, amount, onClose }: ToastProps) {
  const [isEntering, setIsEntering] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Entrance animation
    setTimeout(() => setIsEntering(false), 10);

    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => onClose(id), 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-6 h-6 text-green-400" />;
      case 'alert':
        return <AlertTriangle className="w-6 h-6 text-orange-400" />;
      case 'achievement':
        return <Trophy className="w-6 h-6 text-gold-400" />;
      case 'streak':
        return <Flame className="w-6 h-6 text-orange-400" />;
      default:
        return <Info className="w-6 h-6 text-blue-400" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'from-green-900/90 to-green-800/90';
      case 'alert':
        return 'from-orange-900/90 to-orange-800/90';
      case 'achievement':
        return 'from-yellow-900/90 to-yellow-800/90';
      case 'streak':
        return 'from-orange-900/90 to-red-800/90';
      default:
        return 'from-blue-900/90 to-blue-800/90';
    }
  };

  const content = (
    <div
      className={`fixed top-4 right-4 z-[90] max-w-sm pointer-events-auto transition-all duration-300 ${
        isEntering || isLeaving ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'
      }`}
    >
      <div
        className={`bg-gradient-to-br ${getBgColor()} backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/20 overflow-hidden`}
      >
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" />

        {/* Content */}
        <div className="relative flex items-start gap-3">
          {/* Icon with pulse */}
          <div className="flex-shrink-0 animate-pulse-glow rounded-full p-2 bg-white/10">
            {getIcon()}
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-semibold text-sm">{title}</h4>
            {description && (
              <p className="text-gray-300 text-sm mt-1 line-clamp-2">{description}</p>
            )}
            {amount !== undefined && (
              <div className="mt-2 text-2xl font-bold text-green-400">
                +${amount.toFixed(2)}
              </div>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={() => {
              setIsLeaving(true);
              setTimeout(() => onClose(id), 300);
            }}
            className="flex-shrink-0 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full bg-white/50 animate-[shrink_5s_linear_forwards]" />
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

// Container for multiple toasts
export function ToastContainer({ toasts, onRemove }: { toasts: ToastProps[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed top-4 right-4 z-[90] space-y-2">
      {toasts.map((toast) => (
        <NotificationToast key={toast.id} {...toast} onClose={onRemove} />
      ))}
    </div>
  );
}
