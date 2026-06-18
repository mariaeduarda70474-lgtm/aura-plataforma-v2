import { useState } from 'react';
import {
  CreditCard,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Shield,
  X,
  Wifi,
  Film,
  Music,
  ShoppingCart,
  Car,
  Home,
} from 'lucide-react';

const accountCategories = [
  {
    name: 'Banking',
    icon: CreditCard,
    accounts: [
      {
        name: 'Chase Checking',
        type: 'Bank Account',
        status: 'connected',
        lastSync: '2 mins ago',
        issues: 0,
      },
      {
        name: 'Chase Credit Card',
        type: 'Credit Card',
        status: 'connected',
        lastSync: '5 mins ago',
        issues: 2,
      },
    ],
  },
  {
    name: 'Subscriptions',
    icon: Film,
    accounts: [
      {
        name: 'Netflix',
        type: 'Streaming',
        status: 'connected',
        lastSync: '1 hour ago',
        issues: 1,
      },
      {
        name: 'Spotify',
        type: 'Music',
        status: 'connected',
        lastSync: '3 hours ago',
        issues: 0,
      },
      {
        name: 'Adobe CC',
        type: 'Software',
        status: 'connected',
        lastSync: '1 day ago',
        issues: 1,
      },
    ],
  },
  {
    name: 'Utilities',
    icon: Home,
    accounts: [
      {
        name: 'AT&T Internet',
        type: 'Internet',
        status: 'connected',
        lastSync: '12 hours ago',
        issues: 1,
      },
      {
        name: 'T-Mobile',
        type: 'Mobile',
        status: 'connected',
        lastSync: '6 hours ago',
        issues: 0,
      },
    ],
  },
];

const availableConnections = [
  { name: 'Bank of America', category: 'Banking', icon: CreditCard },
  { name: 'Uber', category: 'Transportation', icon: Car },
  { name: 'Amazon Prime', category: 'Shopping', icon: ShoppingCart },
  { name: 'Disney+', category: 'Streaming', icon: Film },
  { name: 'Apple Music', category: 'Music', icon: Music },
  { name: 'Comcast Xfinity', category: 'Internet', icon: Wifi },
];

export default function AccountsPanel() {
  const [showConnect, setShowConnect] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Connected Accounts</h3>
          <p className="text-gray-400 text-sm">8 accounts connected and being monitored</p>
        </div>
        <button
          onClick={() => setShowConnect(!showConnect)}
          className="flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-gray-900 font-medium py-2 px-4 rounded-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Account
        </button>
      </div>

      {/* Connect Modal */}
      {showConnect && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-semibold text-white">Connect New Account</h4>
              <button
                onClick={() => setShowConnect(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <input
                type="text"
                placeholder="Search services..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {availableConnections.map((service, index) => (
                <button
                  key={index}
                  className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/30 rounded-lg p-4 text-left transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <div className="font-medium text-white">{service.name}</div>
                    <div className="text-gray-500 text-sm">{service.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Connected Accounts by Category */}
      {accountCategories.map((category, cIndex) => (
        <div key={cIndex}>
          <div className="flex items-center gap-2 mb-4">
            <category.icon className="w-5 h-5 text-gold-400" />
            <h4 className="text-lg font-medium text-white">{category.name}</h4>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.accounts.map((account, aIndex) => (
              <div
                key={aIndex}
                className="bg-white/5 border border-white/10 hover:border-gold-500/30 rounded-xl p-4 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <div>
                      <h5 className="font-medium text-white">{account.name}</h5>
                      <p className="text-gray-500 text-sm">{account.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <span className="text-green-400 text-xs">Active</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Last synced {account.lastSync}</span>
                  {account.issues > 0 ? (
                    <span className="text-orange-400 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      {account.issues} issue{account.issues > 1 ? 's' : ''}
                    </span>
                  ) : (
                    <span className="text-green-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      All clear
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/30 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-gold-400" />
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Your Data is Secure</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Aura uses bank-level encryption and never stores your login credentials. All data
              transmission uses 256-bit SSL encryption. Your privacy is our top priority.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
