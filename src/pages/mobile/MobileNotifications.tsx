import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  AlertTriangle,
  CheckCircle2,
  Clock,
  X,
} from 'lucide-react';

interface Notification {
  id: number;
  type: 'success' | 'alert' | 'pending' | 'info';
  title: string;
  description: string;
  time: string;
  amount?: number;
  read: boolean;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: 'success',
    title: 'Netflix Price Reduced',
    description: 'Successfully negotiated from $17.99 to $12.99',
    time: '2 hours ago',
    amount: 60,
    read: false,
  },
  {
    id: 2,
    type: 'success',
    title: 'Uber Refund Processed',
    description: 'Refund of $15 for cancelled ride approved',
    time: '5 hours ago',
    amount: 15,
    read: false,
  },
  {
    id: 3,
    type: 'alert',
    title: 'Internet Bill Increased',
    description: 'Your AT&T bill jumped from $59 to $89',
    time: '1 day ago',
    read: false,
  },
  {
    id: 4,
    type: 'pending',
    title: 'Credit Card Fee Waiver',
    description: ' negotiating with Chase Bank...',
    time: '2 days ago',
    amount: 95,
    read: true,
  },
  {
    id: 5,
    type: 'success',
    title: 'Amazon Late Fee Removed',
    description: 'Successfully disputed unfair late fee',
    time: '3 days ago',
    amount: 45,
    read: true,
  },
  {
    id: 6,
    type: 'alert',
    title: 'Forgotten Subscription',
    description: 'Adobe CC unused for 90+ days',
    time: '4 days ago',
    read: true,
  },
];

export default function MobileNotifications({ onBack }: { onBack: () => void }) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notificationList, setNotificationList] = useState(notifications);

  const displayNotifications =
    filter === 'unread'
      ? notificationList.filter((n) => !n.read)
      : notificationList;

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: number) => {
    setNotificationList(
      notificationList.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDismiss = (id: number) => {
    setNotificationList(notificationList.filter((n) => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return { icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/20' };
      case 'alert':
        return { icon: AlertTriangle, color: 'text-orange-400', bg: 'bg-orange-500/20' };
      case 'pending':
        return { icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/20' };
      default:
        return { icon: Bell, color: 'text-gray-400', bg: 'bg-gray-500/20' };
    }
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
          <div className="text-center">
            <h1 className="text-white font-semibold text-lg">Notifications</h1>
            <p className="text-gray-500 text-xs">{unreadCount} unread</p>
          </div>
          <button className="text-gold-400 text-sm font-medium">Mark all read</button>
        </div>

        {/* Filter tabs */}
        <div className="px-6 pb-4 flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-900/50 text-gray-400'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-900/50 text-gray-400'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* No notifications state */}
        {displayNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4">
              <Bell className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-white font-medium mb-2">All caught up!</h3>
            <p className="text-gray-500 text-sm">No new notifications</p>
          </div>
        ) : (
          <>
            {displayNotifications.map((notification) => {
              const iconConfig = getIcon(notification.type);
              const Icon = iconConfig.icon;

              return (
                <div
                  key={notification.id}
                  className={`relative bg-gray-900/50 backdrop-blur-sm border rounded-2xl p-4 transition-all ${
                    notification.read
                      ? 'border-gray-800'
                      : 'border-gold-500/30 bg-gold-500/5'
                  }`}
                >
                  {/* Unread indicator */}
                  {!notification.read && (
                    <div className="absolute top-4 right-4 w-2 h-2 bg-gold-400 rounded-full" />
                  )}

                  <div className="flex gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconConfig.bg}`}
                    >
                      <Icon className={`w-6 h-6 ${iconConfig.color}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-white font-medium">{notification.title}</h3>
                        {notification.amount && (
                          <span className="text-green-400 font-bold text-lg">
                            ${notification.amount}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-2">
                        {notification.description}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-600 text-xs">{notification.time}</span>
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-gold-400 text-xs font-medium"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDismiss(notification.id)}
                      className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Summary card */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-5 mt-6">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-5 h-5 text-gold-400" />
                <h3 className="text-white font-medium">This Week's Summary</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">$120</p>
                  <p className="text-gray-500 text-xs">Recovered</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-400">3</p>
                  <p className="text-gray-500 text-xs">In Progress</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-400">2</p>
                  <p className="text-gray-500 text-xs">Alerts</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
