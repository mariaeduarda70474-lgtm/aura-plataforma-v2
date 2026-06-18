import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Tag,
  ChevronLeft,
  Shield,
  Calendar,
  User,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  MessageCircle,
} from 'lucide-react';
import { getPostBySlug, getRelatedPosts, type BlogSection } from '../lib/blogData';
import SEO from '../components/SEO';

function BlogContent({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="space-y-6">
      {sections.map((section, i) => {
        if (section.type === 'heading') {
          const Heading = `h${section.level || 2}` as 'h2' | 'h3';
          const size = section.level === 3 ? 'text-xl' : 'text-2xl';
          return (
            <Heading key={i} className={`${size} font-bold text-white mt-10 mb-4 leading-tight`}>
              {section.content}
            </Heading>
          );
        }
        if (section.type === 'paragraph') {
          return (
            <p key={i} className="text-gray-300 leading-relaxed text-base">
              {section.content}
            </p>
          );
        }
        if (section.type === 'list' && section.items) {
          return (
            <ul key={i} className="space-y-2 ml-4">
              {section.items.map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (section.type === 'quote') {
          return (
            <blockquote key={i} className="border-l-4 border-gold-500 pl-4 py-2 bg-gold-500/5 rounded-r-lg">
              <p className="text-gray-200 italic text-lg">{section.content}</p>
            </blockquote>
          );
        }
        if (section.type === 'tip') {
          return (
            <div key={i} className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-5 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-200 text-sm leading-relaxed">{section.content}</p>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || '');
  const relatedPosts = post ? getRelatedPosts(post.slug) : [];

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-gray-400 mb-6">The article you are looking for does not exist.</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <SEO
        title={post.metaTitle}
        description={post.metaDescription}
        keywords={post.metaKeywords}
        ogTitle={post.metaTitle}
        ogDescription={post.metaDescription}
        ogType="article"
        canonical={`https://aura.app/blog/${post.slug}`}
      />

      {/* Header */}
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
              <Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link>
              <Link to="/auth" className="bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-4 py-2 rounded-lg hover:from-gold-600 hover:to-gold-700 transition-all text-sm">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-8"
        >
          <ChevronLeft className="w-4 h-4" /> All Articles
        </Link>

        {/* Meta Tags */}
        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
          <span className="inline-flex items-center gap-1 bg-gold-500/10 text-gold-400 px-3 py-1 rounded-full font-medium">
            <Tag className="w-3 h-3" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-gray-500">
            <Clock className="w-3 h-3" />
            {post.readingTime} min read
          </span>
          <span className="inline-flex items-center gap-1 text-gray-500">
            <Calendar className="w-3 h-3" />
            {post.publishedDate}
          </span>
          {post.updatedDate !== post.publishedDate && (
            <span className="inline-flex items-center gap-1 text-gray-500">
              Updated {post.updatedDate}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Author */}
        <div className="flex items-center gap-3 mb-10 pb-8 border-b border-white/10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-medium">{post.author}</div>
            <div className="text-gray-500 text-sm">{post.authorRole}</div>
          </div>
        </div>

        {/* Content */}
        <BlogContent sections={post.content} />

        {/* FAQs */}
        {post.faqs && post.faqs.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-gold-400" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {post.faqs.map((faq, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 bg-gradient-to-br from-gold-500/10 to-gold-500/5 border border-gold-500/20 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-white mb-3">
            Put These Tips Into Action
          </h3>
          <p className="text-gray-400 mb-6">
            Aura automates every strategy in this article. From finding hidden fees to negotiating your bills, Aura works 24/7 to save you money.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 font-semibold px-6 py-3 rounded-xl hover:from-gold-600 hover:to-gold-700 transition-all shadow-lg shadow-gold-500/30"
          >
            Start Saving with Aura
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-white mb-6">Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/blog/${rp.slug}`}
                  className="group bg-white/5 border border-white/10 rounded-xl p-5 hover:border-gold-500/30 transition-all"
                >
                  <span className="inline-flex items-center gap-1 bg-gold-500/10 text-gold-400 px-2 py-1 rounded-full text-xs font-medium mb-2">
                    <Tag className="w-3 h-3" />
                    {rp.category}
                  </span>
                  <h3 className="text-lg font-semibold text-white group-hover:text-gold-400 transition-colors">
                    {rp.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">{rp.readingTime} min read</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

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
