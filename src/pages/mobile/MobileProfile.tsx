import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import {
  ArrowLeft,
  Shield,
  Bell,
  CreditCard,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  Crown,
  Award,
  TrendingUp,
  Settings,
  Moon,
  Globe,
} from 'lucide-react';
import { ScreenType } from '../MobileApp';

interface MobileProfileProps {
  onBack: () => void;
  onNavigate: (screen: ScreenType) => void;
  session: any;
}

export default function MobileProfile({ onBack, onNavigate, session }: MobileProfileProps) {
  const [showSettings, setShowSettings] = useState(false);

  const stats = [
    { label: 'Total Recovered', value: '$2,847', icon: TrendingUp },
    { label: 'Cases Won', value: '47', icon: Award },
    { label: 'Success Rate', value: '94%', icon: Shield },
  ];

  const menuItems = [
    {
      icon: Crown,
      label: 'Aura Premium',
      description: 'Unlock advanced features',
      screen: 'premium' as ScreenType,
      special: true,
    },
    {
      icon: CreditCard,
      label: 'Connected Accounts',
      description: '12 accounts linked',
      screen: null,
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: '3 new alerts',
      screen: 'notifications' as ScreenType,
    },
    {
      icon: Shield,
      label: 'Privacy & Security',
      description: 'Data and permissions',
      screen: null,
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'Get help from our team',
      screen: null,
    },
    {
      icon: FileText,
      label: 'Terms & Legal',
      description: 'Policies and agreements',
      screen: null,
    },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Header */}
      <div className="bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white font-semibold text-lg">Profile</h1>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Profile card */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white text-2xl font-bold">
              {session?.user?.email?.[0].toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-white text-xl font-semibold mb-1">
                {session?.user?.email?.split('@')[0] || 'User'}
              </h2>
              <p className="text-gray-400 text-sm">{session?.user?.email || 'user@email.com'}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-gray-800/50 rounded-xl p-3 text-center"
              >
                <stat.icon className="w-5 h-5 text-gold-400 mx-auto mb-2" />
                <p className="text-white font-bold text-lg">{stat.value}</p>
                <p className="text-gray-500 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Premium upsell card */}
        <div className="bg-gradient-to-r from-gold-500/20 to-gold-600/10 border border-gold-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/30">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold mb-1">Upgrade to Premium</h3>
              <p className="text-gray-400 text-sm">Unlimited recoveries • Priority support</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gold-400" />
          </div>
        </div>

        {/* Menu items */}
        <div className="space-y-2">
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={() => item.screen && onNavigate(item.screen)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                item.special
                  ? 'bg-gradient-to-r from-gold-500/20 to-gold-600/10 border border-gold-500/30'
                  : 'bg-gray-900/50 border border-gray-800 hover:bg-gray-800/50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  item.special ? 'bg-gold-500/20' : 'bg-gray-800'
                }`}
              >
                <item.icon
                  className={`w-5 h-5 ${item.special ? 'text-gold-400' : 'text-gray-400'}`}
                />
              </div>
              <div className="flex-1 text-left">
                <p className={`font-medium ${item.special ? 'text-gold-300' : 'text-white'}`}>
                  {item.label}
                </p>
                <p className="text-gray-500 text-sm">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          ))}
        </div>

        {/* Settings panel */}
        {showSettings && (
          <div className="space-y-2 mt-4">
            <button className="w-full flex items-center gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center">
                <Moon className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-gray-500 text-sm">System default</p>
              </div>
              <div className="w-12 h-6 bg-gold-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </button>

            <button className="w-full flex items-center gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center">
                <Globe className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white font-medium">Language</p>
                <p className="text-gray-500 text-sm">English</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        )}

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-4 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl hover:bg-red-500/20 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-400" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-red-400 font-medium">Sign Out</p>
            <p className="text-gray-500 text-sm">Return to login screen</p>
          </div>
        </button>

        {/* App version */}
        <div className="text-center">
          <p className="text-gray-600 text-sm">Aura v1.0.0</p>
          <p className="text-gray-700 text-xs mt-1">Made with love for your wallet</p>
        </div>
      </div>
    </div>
  );
}
