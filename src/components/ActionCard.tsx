import { DollarSign, CheckCircle2, X, Clock, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ActionData {
  id: string;
  type: string;
  priority: string;
  service: string;
  description: string;
  amount: number;
}

interface ActionCardProps {
  action: ActionData;
  onAction: (id: string, responseType: string) => void;
}

const typeConfig: Record<string, { icon: LucideIcon; color: string; bgColor: string; label: string }> = {
  price_increase: {
    icon: ArrowUpRight,
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/20',
    label: 'Price Increase',
  },
  unfair_charge: {
    icon: DollarSign,
    color: 'text-red-400',
    bgColor: 'bg-red-500/20',
    label: 'Unfair Charge',
  },
  forgotten_subscription: {
    icon: Clock,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    label: 'Forgotten Subscription',
  },
};

const priorityConfig: Record<string, { color: string; badge: string }> = {
  high: {
    color: 'border-red-500/50',
    badge: 'bg-red-500/20 text-red-400',
  },
  medium: {
    color: 'border-yellow-500/30',
    badge: 'bg-yellow-500/20 text-yellow-400',
  },
  low: {
    color: 'border-gray-500/30',
    badge: 'bg-gray-500/20 text-gray-400',
  },
};

export default function ActionCard({ action, onAction }: ActionCardProps) {
  const config = typeConfig[action.type] || typeConfig.unfair_charge;
  const priority = priorityConfig[action.priority] || priorityConfig.medium;
  const Icon = config.icon;

  return (
    <div
      className={`bg-white/5 backdrop-blur-lg rounded-xl p-5 border ${priority.color} hover:border-gold-500/50 transition-all duration-200 group`}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
          {Icon && <Icon className={`w-5 h-5 ${config.color}`} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-white truncate">{action.service}</h4>
            <span className={`text-xs px-2 py-0.5 rounded-full ${priority.badge}`}>
              {action.priority}
            </span>
          </div>
          <p className="text-gray-400 text-sm line-clamp-2">{action.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-bold text-green-400">+${action.amount.toFixed(2)}</div>
        <div className="text-gray-500 text-sm">Potential savings</div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onAction(action.id, 'approve')}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-gray-900 font-medium py-2 px-4 rounded-lg transition-all press-effect"
        >
          <CheckCircle2 className="w-4 h-4" />
          Recover
        </button>
        <button
          onClick={() => onAction(action.id, 'dismiss')}
          className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-gray-300 font-medium py-2 px-4 rounded-lg transition-all border border-white/20 press-effect"
        >
          <X className="w-4 h-4" />
          Ignore
        </button>
      </div>
    </div>
  );
}
