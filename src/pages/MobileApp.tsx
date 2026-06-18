import { useState, useEffect } from 'react';
import type { Session } from '@supabase/supabase-js';
import Onboarding from './mobile/Onboarding';
import MobileLogin from './mobile/MobileLogin';
import MobileDashboard from './mobile/MobileDashboard';
import MobileChat from './mobile/MobileChat';
import FinancialOverview from './mobile/FinancialOverview';
import IncomeOpportunities from './mobile/IncomeOpportunities';
import MobileProfile from './mobile/MobileProfile';
import MobileNotifications from './mobile/MobileNotifications';
import MobilePremium from './mobile/MobilePremium';
import { supabase } from '../lib/supabase';

export type ScreenType =
  | 'onboarding'
  | 'login'
  | 'home'
  | 'ai-assistant'
  | 'financial-overview'
  | 'income-opportunities'
  | 'profile'
  | 'notifications'
  | 'premium';

export default function MobileApp() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('onboarding');
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        setCurrentScreen('home');
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setCurrentScreen('home');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 animate-pulse shadow-lg shadow-gold-500/50" />
          <div className="absolute inset-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 animate-ping opacity-30" />
        </div>
      </div>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onComplete={() => setCurrentScreen('login')} />;
      case 'login':
        return <MobileLogin onSuccess={() => setCurrentScreen('home')} />;
      case 'home':
        return <MobileDashboard onNavigate={setCurrentScreen} session={session} />;
      case 'ai-assistant':
        return <MobileChat onBack={() => setCurrentScreen('home')} />;
      case 'financial-overview':
        return <FinancialOverview onBack={() => setCurrentScreen('home')} />;
      case 'income-opportunities':
        return <IncomeOpportunities onBack={() => setCurrentScreen('home')} />;
      case 'profile':
        return <MobileProfile onBack={() => setCurrentScreen('home')} onNavigate={setCurrentScreen} session={session} />;
      case 'notifications':
        return <MobileNotifications onBack={() => setCurrentScreen('home')} />;
      case 'premium':
        return <MobilePremium onBack={() => setCurrentScreen('home')} />;
      default:
        return <MobileDashboard onNavigate={setCurrentScreen} session={session} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-950">
      <div className="max-w-md mx-auto relative overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
}
