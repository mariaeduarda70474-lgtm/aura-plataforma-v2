import { useState } from 'react';
import {
  ArrowLeft,
  TrendingUp,
  DollarSign,
  CreditCard,
  PiggyBank,
  ArrowUpRight,
  Calendar,
  Filter,
} from 'lucide-react';

export default function FinancialOverview({ onBack }: { onBack: () => void }) {
  const [timeRange, setTimeRange] = useState('month');

  const stats = [
    {
      label: 'Total Recovered',
      value: '$2,847',
      change: '+23%',
      positive: true,
      icon: TrendingUp,
      color: 'text-green-400',
    },
    {
      label: 'This Month',
      value: '$847',
      change: '+$127',
      positive: true,
      icon: DollarSign,
      color: 'text-gold-400',
    },
    {
      label: 'Pending',
      value: '$342',
      change: '3 items',
      positive: false,
      icon: PiggyBank,
      color: 'text-blue-400',
    },
    {
      label: 'Connected',
      value: '12 accounts',
      change: '+1 new',
      positive: true,
      icon: CreditCard,
      color: 'text-purple-400',
    },
  ];

  const recoveryBreakdown = [
    { category: 'Subscriptions', amount: 1020, percentage: 36 },
    { category: 'Utilities', amount: 720, percentage: 25 },
    { category: 'Bank Fees', amount: 540, percentage: 19 },
    { category: 'Services', amount: 380, percentage: 13 },
    { category: 'Other', amount: 187, percentage: 7 },
  ];

  const timeline = [
    {
      date: 'Today',
      items: [
        { service: 'Netflix', amount: 60, type: 'Price reduced' },
        { service: 'Uber', amount: 15, type: 'Refund processed' },
      ],
    },
    {
      date: 'Yesterday',
      items: [
        { service: 'Amazon', amount: 45, type: 'Late fee waived' },
      ],
    },
    {
      date: 'This Week',
      items: [
        { service: 'Phone Bill', amount: 240, type: 'Plan negotiated' },
        { service: 'Gym', amount: 89, type: 'Charge recovered' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Header */}
      <div className="bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white font-semibold text-lg">Financial Overview</h1>
          </div>
          <button className="p-2 hover:bg-gray-800 rounded-xl transition-colors">
            <Calendar className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Time range selector */}
        <div className="px-6 pb-4 flex gap-2">
          {['week', 'month', 'year', 'all'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Hero metric */}
        <div className="bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-500/30 rounded-3xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gold-300 text-sm mb-2">Total Lifetime Recovery</p>
              <h2 className="text-5xl font-bold text-white">$2,847</h2>
            </div>
            <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              <ArrowUpRight className="w-4 h-4" />
              <span className="font-medium">+$847 this month</span>
            </div>
          </div>

          {/* Mini chart bars */}
          <div className="flex items-end gap-2 h-24 mt-6">
            {[40, 60, 45, 80, 55, 90, 75, 95, 65, 85, 70, 100].map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-gold-500 to-gold-600 rounded-t transition-all hover:from-gold-400 hover:to-gold-500"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dec</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <span
                  className={`text-xs font-medium ${
                    stat.positive ? 'text-green-400' : 'text-gray-400'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-gray-500 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Recovery breakdown */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recovery Breakdown</h3>
            <button className="text-gold-400 text-sm font-medium">Details</button>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-5">
            {recoveryBreakdown.map((item, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm">{item.category}</span>
                  <span className="text-white font-medium">${item.amount}</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recovery timeline */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Activity</h3>
            <button className="flex items-center gap-1 text-gray-400 text-sm">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {timeline.map((day, dayIndex) => (
            <div key={dayIndex} className="mb-6">
              <p className="text-gold-400 text-xs font-small mb-3 px-2">{day.date}</p>
              <div className="space-y-3">
                {day.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-white font-medium">{item.service}</p>
                      <p className="text-gray-500 text-xs">{item.type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-400 font-semibold">+${item.amount}</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
