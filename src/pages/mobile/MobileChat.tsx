import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Sparkles, Bot, Zap } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  actions?: { label: string; action: string }[];
}

const quickActions = [
  { label: 'Find forgotten subscriptions', icon: Zap },
  { label: 'Negotiate my bills', icon: Zap },
  { label: 'Check for unfair charges', icon: Zap },
];

export default function MobileChat({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      type: 'bot',
      content:
        "Hi! I'm Aura, your AI advocate. I can help you find hidden money, negotiate bills, and recover unfair charges. What would you like to do?",
      timestamp: new Date(),
      actions: [
        { label: 'Scan my accounts', action: 'scan' },
        { label: 'Show pending issues', action: 'issues' },
        { label: 'Ask a question', action: 'question' },
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length,
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 1,
        type: 'bot',
        content: getAIResponse(input),
        timestamp: new Date(),
        actions: [
          { label: 'Proceed', action: 'proceed' },
          { label: 'Learn more', action: 'learn' },
        ],
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (text: string): string => {
    if (text.toLowerCase().includes('scan')) {
      return "Great! I've scanned your connected accounts and found 3 potential savings opportunities:\n\n• Netflix: Price increased by $3/mo ($36/year)\n• Uber: 1 charge for cancelled ride ($15)\n• Internet: Promotional rate expired ($20/mo = $240/year)\n\nTotal potential savings: $291/year. Should I start negotiating these for you?";
    }
    return "I understand. Let me analyze this for you. I'll search through your recent transactions, contracts, and service terms to find the best recovery opportunities. This usually takes just a few seconds.";
  };

  const handleActionClick = (action: string) => {
    setInput(action === 'scan' ? 'Scan my accounts' : 'Show me issues');
    handleSend();
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center gap-4 px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-white font-semibold">Aura AI</h2>
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-400" />
                <span className="text-gray-500 text-xs">Always here to help</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-thin">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 ${
                message.type === 'user'
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900'
                  : 'bg-gray-900 border border-gray-800 text-white'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {message.content}
              </p>
              {message.actions && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {message.actions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => handleActionClick(action.action)}
                      className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
              <p className="text-xs opacity-60 mt-2">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                  style={{ animationDelay: '0.1s' }}
                />
                <div
                  className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-3 flex gap-2 overflow-x-auto scrollbar-thin">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => setInput(action.label)}
            className="flex items-center gap-2 bg-gray-900 border border-gray-800 hover:border-gold-500/50 rounded-xl px-4 py-2 whitespace-nowrap transition-colors"
          >
            <action.icon className="w-4 h-4 text-gold-400" />
            <span className="text-white text-sm">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 px-6 py-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-12 h-12 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 flex items-center justify-center shadow-lg shadow-gold-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-5 h-5 text-gray-900" />
          </button>
        </div>
      </div>
    </div>
  );
}
