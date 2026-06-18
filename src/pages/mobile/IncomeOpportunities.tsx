import { useState } from 'react';
import {
  ArrowLeft,
  Zap,
  Film,
  Wifi,
  CreditCard,
  ShoppingCart,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
} from 'lucide-react';

interface Opportunity {
  id: number;
  service: string;
  category: string;
  type: string;
  amount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  timeToRecover: string;
  icon: typeof Film;
  color: string;
  description: string;
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    service: 'Netflix',
    category: 'Streaming',
    type: 'Price Increase',
    amount: 60,
    difficulty: 'easy',
    timeToRecover: '< 5 mins',
    icon: Film,
    color: 'text-red-400',
    description: 'Price increased from $14.99 to $17.99 without notice. Can negotiate back to $12.99.',
  },
  {
    id: 2,
    service: 'AT&T Internet',
    category: 'Internet',
    type: 'Promotional Rate Expired',
    amount: 240,
    difficulty: 'medium',
    timeToRecover: '1-2 hours',
    icon: Wifi,
    color: 'text-blue-400',
    description: 'Promotional rate expired. Current rate $89/mo. Can negotiate to $59/mo.',
  },
  {
    id: 3,
    service: 'Uber',
    category: 'Transportation',
    type: 'Unfair Charge',
    amount: 15,
    difficulty: 'easy',
    timeToRecover: '< 5 mins',
    icon: ShoppingCart,
    color: 'text-green-400',
    description: 'Detected charge for cancelled ride. Instant refund available.',
  },
  {
    id: 4,
    service: 'Chase Credit Card',
    category: 'Banking',
    type: 'Annual Fee',
    amount: 95,
    difficulty: 'medium',
    timeToRecover: '1-3 days',
    icon: CreditCard,
    color: 'text-purple-400',
    description: 'Annual fee can be waived for loyalty customers. Success rate: 78%.',
  },
  {
    id: 5,
    service: 'Adobe Creative Cloud',
    category: 'Software',
    type: 'Forgotten Subscription',
    amount: 179,
    difficulty: 'easy',
    timeToRecover: '< 10 mins',
    icon: Zap,
    color: 'text-orange-400',
    description: 'Unused for 90+ days. Can recover last 3 months of charges.',
  },
];

const filters = ['All', 'Easy Wins', 'High Value', 'Quick Wins', 'Banking', 'Streaming'];

export default function IncomeOpportunities({ onBack }: { onBack: () => void }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const totalPotential = opportunities.reduce((sum, opp) => sum + opp.amount, 0);

  const filteredOpportunities = opportunities.filter((opp) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Easy Wins') return opp.difficulty === 'easy';
    if (activeFilter === 'High Value') return opp.amount >= 100;
    if (activeFilter === 'Quick Wins') return opp.timeToRecover.includes('mins');
    if (activeFilter === 'Banking') return opp.category === 'Banking';
    if (activeFilter === 'Streaming') return opp.category === 'Streaming';
    return true;
  });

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
            <div>
              <h1 className="text-white font-semibold text-lg">Income Opportunities</h1>
              <p className="text-gray-500 text-xs">{filteredOpportunities.length} found</p>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-800 rounded-xl transition-colors">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Search */}
        <div className="px-6 pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search opportunities..."
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-12 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500 transition-colors"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 pb-4 flex gap-2 overflow-x-auto scrollbar-thin">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Total potential banner */}
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/10 border border-green-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-green-300 text-xs">Potential Recovery</p>
              <p className="text-3xl font-bold text-white">${totalPotential}</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            {opportunities.length} opportunities identified across your accounts
          </p>
        </div>

        {/* Opportunities list */}
        <div className="space-y-4">
          {filteredOpportunities.map((opp) => (
            <div
              key={opp.id}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden"
            >
              {/* Main card */}
              <div
                className="p-4 cursor-pointer"
                onClick={() => setExpandedId(expandedId === opp.id ? null : opp.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center">
                    <opp.icon className={`w-6 h-6 ${opp.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-white font-medium">{opp.service}</h3>
                      <span className="text-green-400 font-bold text-lg">
                        ${opp.amount}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          opp.difficulty === 'easy'
                            ? 'bg-green-500/20 text-green-400'
                            : opp.difficulty === 'medium'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {opp.difficulty}
                      </span>
                      <span className="text-gray-600 text-xs">{opp.timeToRecover}</span>
                    </div>
                    <p className="text-gray-500 text-sm line-clamp-1">
                      {opp.description}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-600 transition-transform ${
                      expandedId === opp.id ? 'rotate-90' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Expanded details */}
              {expandedId === opp.id && (
                <div className="px-4 pb-4 space-y-4">
                  <div className="border-t border-gray-800 pt-4">
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {opp.description}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold py-3 rounded-xl transition-all">
                      Start Recovery
                    </button>
                    <button className="px-4 py-3 bg-gray-800 text-gray-400 rounded-xl hover:text-white transition-colors">
                      Ignore
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
