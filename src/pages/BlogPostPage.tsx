import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blog';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Calendar, User, ChevronRight, HelpCircle } from 'lucide-react';

export function BlogPostPage() {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) return <div>Post not found</div>;

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-medium text-slate-400 mb-8">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/blog" className="hover:text-indigo-600">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 line-clamp-1">{post.title}</span>
        </nav>

        <article className="space-y-8">
          <header className="space-y-6">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest rounded-full">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {post.date}
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                {post.author}
              </div>
            </div>
          </header>

          <AdPlaceholder type="banner" />

          <div 
            className="prose prose-indigo prose-lg max-w-none text-slate-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <AdPlaceholder type="content" />

          {/* FAQ Section */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <HelpCircle className="w-6 h-6 mr-2 text-indigo-600" />
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {post.faqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.question}</h3>
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <section className="pt-12 border-t border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 2).map(p => (
                <Link key={p.id} to={`/blog/${p.id}`} className="group block space-y-4">
                  <div className="aspect-video bg-slate-50 rounded-2xl" />
                  <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{p.title}</h4>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
