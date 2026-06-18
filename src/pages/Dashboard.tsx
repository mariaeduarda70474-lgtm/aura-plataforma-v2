import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Session } from '@supabase/supabase-js';
import {
  Shield,
  TrendingUp,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Target,
  Zap,
  Trophy,
  Flame,
} from 'lucide-react';
import { format } from 'date-fns';
import ActionCard from '../components/ActionCard';
import AccountsPanel from '../components/AccountsPanel';
import CommunityPanel from '../components/CommunityPanel';
import Celebration from '../components/Celebration';
import { ToastContainer } from '../components/NotificationToast';

interface DashboardProps {
  session: Session;
}

export default function Dashboard({ session }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [recoveryActions, setRecoveryActions] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [celebration, setCelebration] = useState<any>(null);
  const [toasts, setToasts] = useState<any[]>([]);

  const pendingActions = recoveryActions.filter(a => a.status === 'pending');
  const completedActions = recoveryActions.filter(a => a.status === 'completed');
  const totalRecovered = completedActions.reduce((sum, a) => sum + Number(a.amount), 0);
  const monthlyRecovered = completedActions
    .filter(a => {
      const actionDate = new Date(a.created_at);
      const thisMonth = new Date();
      return actionDate.getMonth() === thisMonth.getMonth() &&
             actionDate.getFullYear() === thisMonth.getFullYear();
    })
    .reduce((sum, a) => sum + Number(a.amount), 0);

  useEffect(() => {
    if (session?.user) {
      loadUserData();
    }
  }, [session]);

  const loadUserData = async () => {
    if (!session?.user) return;

    setLoading(true);
    try {
      const [profileRes, actionsRes, achievementsRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('user_id', session.user.id).single(),
        supabase.from('recovery_actions').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
        supabase.from('achievements').select('*').eq('user_id', session.user.id),
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (actionsRes.data) setRecoveryActions(actionsRes.data);
      if (achievementsRes.data) setAchievements(achievementsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const actions = pendingActions;

  const quickActions = [
    {
      icon: CreditCard,
      label: 'Connect Account',
      description: 'Add a new bank or service',
    },
    {
      icon: Bell,
      label: 'Review Alerts',
      description: '3 new notifications',
    },
    {
      icon: Target,
      label: 'Monthly Goal',
      description: '$500 recovery target',
    },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'accounts':
        return <AccountsPanel />;
      case 'actions':
        return <ActionHistoryPanel actions={actions} />;
      case 'community':
        return <CommunityPanel />;
      case 'home':
      default:
        return (
          <div className="space-y-8">
            {/* Recovery Stats */}
            <div className="bg-gradient-to-br from-gold-500/20 to-gold-600/20 backdrop-blur-lg rounded-2xl p-8 border border-gold-500/30">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total Recovered</p>
                  <h2 className="text-6xl font-bold text-white">${totalRecovered.toFixed(2)}</h2>
                  <div className="flex items-center gap-2 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">${monthlyRecovered.toFixed(2)} this month</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {profile?.current_streak > 0 && (
                    <div className="flex items-center gap-2 bg-orange-500/20 text-orange-400 px-3 py-1.5 rounded-full text-sm font-medium">
                      <Flame className="w-4 h-4" />
                      {profile.current_streak} day streak
                    </div>
                  )}
                  {profile?.level > 1 && (
                    <div className="flex items-center gap-2 bg-purple-500/20 text-purple-400 px-3 py-1.5 rounded-full text-sm font-medium">
                      <Trophy className="w-4 h-4" />
                      Level {profile.level}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mt-6">
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Pending</p>
                  <p className="text-2xl font-bold text-white">{pendingActions.length}</p>
                </div>
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Completed</p>
                  <p className="text-2xl font-bold text-white">{completedActions.length}</p>
                </div>
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Achievements</p>
                  <p className="text-2xl font-bold text-white">{achievements.filter(a => a.unlocked_at).length}</p>
                </div>
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">XP Points</p>
                  <p className="text-2xl font-bold text-white">{profile?.experience_points || 0}</p>
                </div>
              </div>
            </div>

            {/* Pending Actions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-gold-400" />
                  Actions Pending ({pendingActions.length})
                </h3>
                <button className="text-gold-400 hover:text-gold-300 text-sm font-medium flex items-center gap-1 transition-colors">
                  View All <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              {pendingActions.length === 0 ? (
                <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 text-center">
                  <CheckCircle2 className="w-16 h-16 text-gold-400 mx-auto mb-4 opacity-50" />
                  <p className="text-gray-400">No pending actions. Connect accounts to find opportunities!</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-4">
                  {pendingActions.slice(0, 3).map((action) => (
                    <ActionCard key={action.id} action={action} onAction={handleAction} />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/30 rounded-xl p-6 text-left transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <action.icon className="w-6 h-6 text-gold-400" />
                  </div>
                  <h4 className="font-semibold text-white mb-1">{action.label}</h4>
                  <p className="text-gray-400 text-sm">{action.description}</p>
                </button>
              ))}
            </div>

            {/* Achievements Section */}
            {achievements.length > 0 && (
              <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-gold-400" />
                    Achievements
                  </h3>
                  <span className="text-gray-400 text-sm">
                    {achievements.filter(a => a.unlocked_at).length}/{achievements.length} unlocked
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {achievements.slice(0, 4).map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-xl transition-all ${
                        achievement.unlocked_at
                          ? 'bg-gold-500/20 border border-gold-500/30'
                          : 'bg-gray-700/50 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-center mb-2">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          achievement.unlocked_at ? 'bg-gold-500/30' : 'bg-gray-600'
                        }`}>
                          <Trophy className={`w-5 h-5 ${
                            achievement.unlocked_at ? 'text-gold-400' : 'text-gray-500'
                          }`} />
                        </div>
                      </div>
                      <p className="text-white text-sm font-medium text-center mb-2">
                        {achievement.achievement_name}
                      </p>
                      <div className="flex items-center gap-1">
                        <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-gold-500 to-gold-600"
                            style={{ width: `${Math.min(achievement.progress, 100)}%` }}
                          />
                        </div>
                        <span className="text-gray-400 text-xs">{Math.round(achievement.progress)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Community Stats */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-gold-400" />
                <h3 className="text-lg font-semibold text-white">
                  Community Impact This Month
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-gold-400">$2.8M</div>
                  <div className="text-gray-400 text-sm">Total Recovered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400">12,847</div>
                  <div className="text-gray-400 text-sm">Cases Won</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">89%</div>
                  <div className="text-gray-400 text-sm">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const handleAction = async (actionId: string, responseType: string) => {
    const action = recoveryActions.find(a => a.id === actionId);
    const amount = action?.amount || 0;

    if (responseType === 'approve') {
      await supabase.from('recovery_actions').update({ status: 'completed' }).eq('id', actionId);

      // Show celebration for recovered money
      setCelebration({
        type: 'money',
        title: 'Money Recovered!',
        subtitle: `+$${amount.toFixed(2)} added to your wallet`,
        amount: amount,
      });

      // Add toast notification
      const toastId = Date.now().toString();
      setToasts(prev => [...prev, {
        id: toastId,
        type: 'success',
        title: 'Recovery Complete!',
        description: `Successfully recovered $${amount.toFixed(2)} from ${action?.service_name || 'account'}`,
        amount: amount,
      }]);

      await supabase.from('notifications').insert({
        user_id: session.user.id,
        type: 'success',
        title: 'Money Recovered!',
        description: 'Successfully recovered funds',
        amount: amount
      });
    } else if (responseType === 'dismiss') {
      await supabase.from('recovery_actions').update({ status: 'dismissed' }).eq('id', actionId);
    }
    loadUserData();
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 animate-pulse shadow-lg shadow-gold-500/50" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Aura</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('home')}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {session?.user?.email?.split('@')[0] || 'there'}
          </h1>
          <p className="text-gray-400">
            You have <span className="text-gold-400 font-medium">${pendingActions} actions</span> waiting for review
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-white/10">
          <div className="flex gap-8">
            {[
              { id: 'home', label: 'Home', icon: DollarSign },
              { id: 'accounts', label: 'Accounts', icon: CreditCard },
              { id: 'actions', label: 'Actions', icon: Zap },
              { id: 'community', label: 'Community', icon: Sparkles },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 transition-colors ${
                  activeTab === tab.id
                    ? 'text-gold-400 border-b-2 border-gold-400'
                    : 'text-gray-400 hover:text-white border-b-2 border-transparent'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {renderContent()}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-lg border-t border-white/10 md:hidden">
        <div className="flex justify-around py-3">
          {[
            { id: 'home', icon: DollarSign, label: 'Home' },
            { id: 'accounts', icon: CreditCard, label: 'Accounts' },
            { id: 'actions', icon: Zap, label: 'Actions' },
            { id: 'community', icon: Sparkles, label: 'Community' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 ${
                activeTab === item.id ? 'text-gold-400' : 'text-gray-400'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Celebration Modal */}
      {celebration && (
        <Celebration
          type={celebration.type}
          title={celebration.title}
          subtitle={celebration.subtitle}
          amount={celebration.amount}
          onComplete={() => setCelebration(null)}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

function ActionHistoryPanel({ actions }: { actions: any[] }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-4">Action History</h3>
      {actions.map((action: any) => (
        <div
          key={action.id}
          className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-gold-500/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <h4 className="font-medium text-white">{action.service}</h4>
                <p className="text-gray-400 text-sm">{action.description}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-green-400">+${action.amount}</div>
              <div className="text-gray-500 text-sm">
                {format(action.createdAt, 'MMM d')}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
