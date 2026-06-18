import {
  Shield,
  TrendingUp,
  Clock,
  Bell,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Target,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  const stats = [
    { value: '$2.5T', label: 'Lost annually to hidden fees' },
    { value: '89%', label: 'Never check their bills' },
    { value: '3hrs', label: 'Average time to cancel a service' },
  ];

  const features = [
    {
      icon: Shield,
      title: '24/7 Monitoring',
      description:
        'AI continuously scans your accounts for hidden fees, price increases, and forgotten subscriptions',
    },
    {
      icon: Zap,
      title: 'Auto-Negotiation',
      description:
        'Aura calls, emails, and negotiates on your behalf automatically to recover your money',
    },
    {
      icon: TrendingUp,
      title: 'Price Comparison',
      description:
        'Automatically compares your services with better alternatives and switches you over',
    },
    {
      icon: Target,
      title: 'Dispute Resolution',
      description:
        'Opens official complaints with regulators and consumer protection agencies',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Connect Your Accounts',
      description:
        'Securely link your bank accounts, credit cards, and subscriptions',
    },
    {
      step: '2',
      title: 'Aura Works for You',
      description:
        'Our AI identifies problems and takes action automatically',
    },
    {
      step: '3',
      title: 'Watch Money Return',
      description: 'Track recovered funds in real-time with zero effort',
    },
  ];

  const examples = [
    {
      icon: DollarSign,
      title: 'Netflix Increased Your Bill',
      problem: 'Price went from $14.99 to $17.99 without notice',
      action: 'Aura negotiated back to $12.99 (better than original)',
      savings: '$60/year',
    },
    {
      icon: Bell,
      title: 'Forgotten Gym Membership',
      problem: 'Auto-renewing for 8 months at $49/mo',
      action: 'Cancelled and recovered 3 months of charges',
      savings: '$147',
    },
    {
      icon: Clock,
      title: 'Internet Price Increase',
      problem: 'Promotional rate expired, jumped to $89/mo',
      action: 'Negotiated loyalty discount to $59/mo',
      savings: '$360/year',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Marketing Manager',
      content:
        'Aura recovered over $800 in my first month. I had no idea how much I was losing to hidden fees!',
      amount: '$847',
    },
    {
      name: 'James K.',
      role: 'Software Engineer',
      content:
        'Finally someone fighting for me. Cancelled 3 subscriptions I forgot about and saved me $240.',
      amount: '$240',
    },
    {
      name: 'Maria L.',
      role: 'Teacher',
      content:
        'The negotiation feature is incredible. Got my internet bill down by $30/mo without a single phone call.',
      amount: '$360',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Aura</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">
                Stories
              </a>
              <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">
                Blog
              </Link>
              <Link
                to="/auth"
                className="bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-6 py-2 rounded-lg hover:from-gold-600 hover:to-gold-700 transition-all shadow-lg shadow-gold-500/30"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-sm font-medium">
                AI-Powered Consumer Advocacy
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Stop Letting Companies
              <br />
              <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                Take Your Money
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
              Your personal AI advocate that finds hidden fees, negotiates your bills, cancels
              forgotten subscriptions, and recovers money you didn't know you lost.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/auth"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-8 py-4 rounded-xl hover:from-gold-600 hover:to-gold-700 transition-all shadow-lg shadow-gold-500/30 text-lg"
              >
                Start Recovering Money
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all border border-white/20 text-lg">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gold-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real Examples */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              See What Aura Catches
            </h2>
            <p className="text-xl text-gray-400">
              Real examples of money recovered automatically
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {examples.map((example, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-gold-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center mb-4">
                  <example.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{example.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{example.problem}</p>
                <p className="text-gray-300 text-sm mb-4">{example.action}</p>
                <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                  <DollarSign className="w-4 h-4" />
                  Saved {example.savings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              More Than Just an App
            </h2>
            <p className="text-xl text-gray-400">
              Your AI-powered legal and financial defense system
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-white/10 hover:border-gold-500/50 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-gold-500/5 to-gold-600/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Three Steps to Recover Your Money
            </h2>
            <p className="text-xl text-gray-400">
              Zero effort required. We do the work, you keep the money.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-gold-500/30 transition-all">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-gray-900 text-2xl font-bold mb-6 shadow-lg shadow-gold-500/30">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-gold-500/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              People Are Recovering Hundreds
            </h2>
            <p className="text-xl text-gray-400">
              Join thousands who stopped losing money silently
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-gold-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 mb-6">{testimonial.content}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                  <div className="text-2xl font-bold text-gold-400">{testimonial.amount}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gold-500/20 to-gold-600/20 backdrop-blur-lg rounded-3xl p-12 border border-gold-500/30 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gold-500/30">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join the Community Recovering Millions
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Our users have already recovered over $2.8M this month. Start your journey today.
            </p>
            <Link
              to="/auth"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-8 py-4 rounded-xl hover:from-gold-600 hover:to-gold-700 transition-all shadow-lg shadow-gold-500/30 text-lg"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <div className="flex items-center justify-center gap-6 mt-8 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                Setup in 2 minutes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Aura</span>
            </div>
            <p className="text-gray-500">
              © 2026 Aura. Fighting for your financial rights.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
