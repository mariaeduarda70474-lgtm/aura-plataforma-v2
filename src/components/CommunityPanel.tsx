import { useState } from 'react';
import {
  Trophy,
  TrendingUp,
  Users,
  Target,
  Crown,
  Medal,
  Award,
  Star,
  Flame,
  Gift,
  ChevronRight,
} from 'lucide-react';

const leaderboard = [
  { rank: 1, name: 'Jennifer S.', amount: 1247.89, streak: 45, badge: Crown },
  { rank: 2, name: 'Michael K.', amount: 1102.34, streak: 38, badge: Medal },
  { rank: 3, name: 'Amanda L.', amount: 989.12, streak: 32, badge: Award },
  { rank: 4, name: 'David R.', amount: 876.45, streak: 28, badge: null },
  { rank: 5, name: 'Sarah M.', amount: 754.23, streak: 24, badge: null },
  { rank: 6, name: 'You', amount: 347.32, streak: 12, badge: Star, isYou: true },
];

const achievements = [
  {
    name: 'First Recovery',
    description: 'Recover your first $1',
    unlocked: true,
    icon: Gift,
    progress: 100,
  },
  {
    name: 'Streak Master',
    description: 'Use Aura for 7 consecutive days',
    unlocked: true,
    icon: Flame,
    progress: 100,
  },
  {
    name: '$100 Club',
    description: 'Recover over $100 total',
    unlocked: true,
    icon: Target,
    progress: 100,
  },
  {
    name: '$500 Club',
    description: 'Recover over $500 total',
    unlocked: false,
    icon: Target,
    progress: 69,
  },
  {
    name: 'Negotiator Elite',
    description: 'Successfully negotiate 10 issues',
    unlocked: false,
    icon: TrendingUp,
    progress: 60,
  },
  {
    name: 'Community Hero',
    description: 'Help 5 friends recover money',
    unlocked: false,
    icon: Users,
    progress: 20,
  },
];

const challenges = [
  {
    name: 'Monthly $500 Challenge',
    description: 'Recover $500 this month',
    progress: 347.32,
    target: 500,
    reward: 'Premium badge + 50 bonus points',
    daysLeft: 8,
  },
  {
    name: 'Streak Champion',
    description: 'Maintain 30-day streak',
    progress: 12,
    target: 30,
    reward: 'Exclusive avatar frame',
    daysLeft: 18,
  },
];

export default function CommunityPanel() {
  const [activeSection, setActiveSection] = useState('leaderboard');

  return (
    <div className="space-y-8">
      {/* Community Stats Banner */}
      <div className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 border border-gold-500/30 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-gold-400" />
          <h3 className="text-xl font-semibold text-white">Community Impact</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-3xl font-bold text-gold-400">$2.8M</div>
            <div className="text-gray-400 text-sm">Recovered this month</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-400">12,847</div>
            <div className="text-gray-400 text-sm">Cases won</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-400">28,439</div>
            <div className="text-gray-400 text-sm">Active members</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-400">89%</div>
            <div className="text-gray-400 text-sm">Success rate</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10">
        {[
          { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
          { id: 'achievements', label: 'Achievements', icon: Award },
          { id: 'challenges', label: 'Challenges', icon: Target },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex items-center gap-2 pb-4 transition-colors ${
              activeSection === tab.id
                ? 'text-gold-400 border-b-2 border-gold-400'
                : 'text-gray-400 hover:text-white border-b-2 border-transparent'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Leaderboard */}
      {activeSection === 'leaderboard' && (
        <div className="space-y-4">
          <div className="grid gap-4">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`bg-white/5 backdrop-blur-lg rounded-xl p-4 border ${
                  user.isYou
                    ? 'border-gold-500/50 bg-gold-500/10'
                    : 'border-white/10 hover:border-gold-500/30'
                } transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        user.isYou
                          ? 'bg-gradient-to-br from-gold-400 to-gold-600'
                          : 'bg-white/10'
                      }`}
                    >
                      <span className="text-white font-bold text-lg">#{user.rank}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-white">
                          {user.isYou ? 'You' : user.name}
                        </h4>
                        {user.badge && (
                          <user.badge
                            className={`w-4 h-4 ${
                              user.rank === 1
                                ? 'text-yellow-400'
                                : user.rank === 2
                                  ? 'text-gray-300'
                                  : user.rank === 3
                                    ? 'text-amber-600'
                                    : 'text-gold-400'
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Flame className="w-4 h-4 text-orange-400" />
                        {user.streak} day streak
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-green-400">${user.amount.toFixed(2)}</div>
                    <div className="text-gray-500 text-sm">recovered</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {activeSection === 'achievements' && (
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`bg-white/5 border rounded-xl p-5 transition-all ${
                achievement.unlocked
                  ? 'border-gold-500/30'
                  : 'border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    achievement.unlocked ? 'bg-gold-500/20' : 'bg-gray-500/20'
                  }`}
                >
                  <achievement.icon
                    className={`w-7 h-7 ${
                      achievement.unlocked ? 'text-gold-400' : 'text-gray-500'
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-white">{achievement.name}</h4>
                    {achievement.unlocked && (
                      <Star className="w-5 h-5 text-gold-400 fill-gold-400" />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>
                  {!achievement.unlocked && (
                    <div className="space-y-2">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full transition-all"
                          style={{ width: `${achievement.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500">{achievement.progress}% complete</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Challenges */}
      {activeSection === 'challenges' && (
        <div className="space-y-4">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-gold-500/30 rounded-xl p-6 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">{challenge.name}</h4>
                  <p className="text-gray-400 text-sm">{challenge.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">{challenge.daysLeft} days left</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-white font-medium">
                    {challenge.target > 100
                      ? `$${challenge.progress.toFixed(2)} / $${challenge.target}`
                      : `${challenge.progress} / ${challenge.target} days`}
                  </span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full transition-all"
                    style={{
                      width: `${Math.min((challenge.progress / challenge.target) * 100, 100)}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-gray-500 text-sm flex items-center gap-1">
                    <Gift className="w-4 h-4" />
                    {challenge.reward}
                  </div>
                  <button className="text-gold-400 hover:text-gold-300 text-sm font-medium flex items-center gap-1 transition-colors">
                    View Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
