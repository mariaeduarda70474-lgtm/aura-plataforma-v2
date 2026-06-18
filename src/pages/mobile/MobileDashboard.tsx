import { useState } from 'react';
import {
  Shield,
  TrendingUp,
  Zap,
  User,
  Bell,
  Bot,
  Plus,
  ChevronRight,
  DollarSign,
  Target,
  Gift,
  Crown,
  ArrowUpRight,
} from 'lucide-react';
import { ScreenType } from '../MobileApp';

interface MobileDashboardProps {
  onNavigate: (screen: ScreenType) => void;
  session: any;
}

export default function MobileDashboard({ onNavigate, session }: MobileDashboardProps) {
  const [showQuickActions, setShowQuickActions] = useState(false);

  const recoveries = [
    {
      service: 'Netflix',
      amount: 60,
      type: 'Price reduced',
      time: '2 hours ago',
      color: 'text-red-400',
    },
    {
      service: 'Uber',
      amount: 15,
      type: 'Charge refunded',
      time: '5 hours ago',
      color: 'text-blue-400',
    },
    {
      service: 'Internet',
      amount: 120,
      type: 'Bill negotiated',
      time: '1 day ago',
      color: 'text-green-400',
    },
  ];

  const pendingActions = [
    { count: 3, label: 'Issues detected', icon: Zap },
    { count: 1, label: 'Negotiations pending', icon: TrendingUp },
    { count: 2, label: 'Refunds waiting', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-gray-950 pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-500 text-xs">Good morning</p>
              <h1 className="text-white font-semibold text-lg">
                {session?.user?.email?.split('@')[0] || 'User'}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('notifications')}
              className="relative p-3 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors"
            >
              <Bell className="w-5 h-5 text-white" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className="p-3 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors"
            >
              <User className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Main recovery card */}
        <div className="bg-gradient-to-br from-gold-500/20 to-gold-600/20 border border-gold-500/30 rounded-3xl p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gold-300 text-sm mb-1">Recovered This Month</p>
              <h2 className="text-5xl font-bold text-white">$847</h2>
            </div>
            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" />
              +23%
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 border-2 border-gray-950 flex items-center justify-center"
                >
                  {['N', 'U', 'I'][i]}
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              Recovering from <span className="text-white">3 services</span>
            </p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {pendingActions.map((action, i) => (
            <div
              key={i}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-4"
            >
              <action.icon className="w-5 h-5 text-gold-400 mb-3" />
              <p className="text-2xl font-bold text-white mb-1">{action.count}</p>
              <p className="text-gray-500 text-xs">{action.label}</p>
            </div>
          ))}
        </div>

        {/* AI Assistant CTA */}
        <button
          onClick={() => onNavigate('ai-assistant')}
          className="w-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl p-5 flex items-center gap-4 mb-6 hover:from-blue-500/30 hover:to-purple-500/30 transition-all"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center shadow-lg">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-white font-semibold mb-1">Ask Aura AI</h3>
            <p className="text-gray-400 text-sm">Get instant help recovering money</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>

        {/* Recent activity */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Recent Recoveries</h3>
          <button className="text-gold-400 text-sm font-medium">View All</button>
        </div>

        <div className="space-y-3">
          {recoveries.map((recovery, i) => (
            <div
              key={i}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center text-white font-medium">
                {recovery.service[0]}
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{recovery.service}</p>
                <p className="text-gray-500 text-sm">{recovery.type}</p>
              </div>
              <div className="text-right">
                <p className={`text-xl font-bold ${recovery.color}`}>
                  +${recovery.amount}
                </p>
                <p className="text-gray-600 text-xs">{recovery.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions FAB */}
      <div className="fixed bottom-24 right-6 z-50">
        <button
          onClick={() => setShowQuickActions(!showQuickActions)}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/50 hover:scale-110 active:scale-95 transition-transform"
        >
          <Plus
            className={`w-6 h-6 text-white transition-transform ${
              showQuickActions ? 'rotate-45' : ''
            }`}
          />
        </button>

        {showQuickActions && (
          <div className="absolute bottom-20 right-0 flex flex-col gap-3">
            <button
              onClick={() => {
                setShowQuickActions(false);
                onNavigate('income-opportunities');
              }}
              className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Find Money</p>
                <p className="text-gray-500 text-xs">Scan for opportunities</p>
              </div>
            </button>

            <button
              onClick={() => {
                setShowQuickActions(false);
                onNavigate('premium');
              }}
              className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                <Crown className="w-5 h-5 text-gold-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Go Premium</p>
                <p className="text-gray-500 text-xs">Unlock all features</p>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 z-40">
        <div className="max-w-md mx-auto flex justify-around py-4">
          {[
            { icon: DollarSign, label: 'Home', screen: 'home' as ScreenType },
            { icon: TrendingUp, label: 'Finance', screen: 'financial-overview' as ScreenType },
            { icon: Target, label: 'Income', screen: 'income-opportunities' as ScreenType },
            { icon: Bot, label: 'AI', screen: 'ai-assistant' as ScreenType },
            { icon: User, label: 'Profile', screen: 'profile' as ScreenType },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.screen)}
              className={`flex flex-col items-center gap-1 ${
                item.screen === 'home' ? 'text-gold-400' : 'text-gray-500'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
