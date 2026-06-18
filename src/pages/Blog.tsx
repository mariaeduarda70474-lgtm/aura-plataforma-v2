import { Link } from 'react-router-dom';
import { Clock, Tag, ChevronRight, Shield, ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts, getAllCategories } from '../lib/blogData';
import SEO from '../components/SEO';

export default function Blog() {
  const categories = getAllCategories();

  return (
    <div className="min-h-screen bg-gray-950">
      <SEO
        title="Aura Blog - Financial Education, Money Tips & Consumer Advocacy"
        description="Learn how to save money, get out of debt, negotiate bills, and protect your finances. Expert guides, tips, and tools from Aura."
        keywords="financial blog, money tips, save money, debt advice, consumer advocacy, financial education, budget tips, money saving guides"
        ogTitle="Aura Blog - Financial Education & Money Tips"
        ogDescription="Expert guides on saving money, eliminating debt, negotiating bills, and protecting your finances."
        canonical="https://aura.app/blog"
      />

      {/* Header / Nav */}
      <nav className="border-b border-white/10 bg-gray-950/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Aura</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">Home</Link>
              <Link to="/auth" className="bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-4 py-2 rounded-lg hover:from-gold-600 hover:to-gold-700 transition-all text-sm">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-sm font-medium">Financial Education</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Master Your Money
              <br />
              <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                With Expert Guides
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Actionable guides on saving money, eliminating debt, negotiating bills, and reclaiming your financial power.
            </p>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button className="px-4 py-2 rounded-full bg-gold-500/20 text-gold-400 text-sm font-medium border border-gold-500/30">
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full bg-white/5 text-gray-400 text-sm font-medium border border-white/10 hover:bg-white/10 hover:text-white transition-all"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-gold-500/30 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-3 text-sm">
                    <span className="inline-flex items-center gap-1 bg-gold-500/10 text-gold-400 px-2 py-1 rounded-full text-xs font-medium">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      {post.readingTime} min read
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-gray-500 text-sm">{post.publishedDate}</span>
                    <span className="inline-flex items-center gap-1 text-gold-400 text-sm font-medium group-hover:gap-2 transition-all">
                      Read <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Featured Article - Large */}
          <div className="mt-12">
            <Link
              to={`/blog/${blogPosts[0].slug}`}
              className="group block bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-gold-500/30 transition-all duration-300 overflow-hidden"
            >
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4 text-sm">
                  <span className="inline-flex items-center gap-1 bg-gold-500/10 text-gold-400 px-2 py-1 rounded-full text-xs font-medium">
                    <Tag className="w-3 h-3" />
                    {blogPosts[0].category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-gray-500">
                    <Clock className="w-3 h-3" />
                    {blogPosts[0].readingTime} min read
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-gold-400 transition-colors leading-tight">
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-400 text-base leading-relaxed mb-6 max-w-3xl">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-2 text-gold-400 font-medium group-hover:gap-3 transition-all">
                  Read the full guide <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Put These Tips Into Action?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Aura automates everything you just read. It finds hidden fees, negotiates your bills, and cancels unused subscriptions while you focus on what matters.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-8 py-4 rounded-xl hover:from-gold-600 hover:to-gold-700 transition-all shadow-lg shadow-gold-500/30 text-lg"
          >
            Start Saving Automatically
            <ArrowRight className="w-5 h-5" />
          </Link>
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
            <div className="flex items-center gap-6 text-gray-500 text-sm">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
              <Link to="/auth" className="hover:text-white transition-colors">Get Started</Link>
            </div>
            <p className="text-gray-500 text-sm">
              &copy; 2026 Aura. Fighting for your financial rights.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
