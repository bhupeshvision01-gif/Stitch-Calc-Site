import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blog';
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';

export function BlogListPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-medium text-slate-400 mb-8">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900">Blog</span>
        </nav>

        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            CreatorProfitLab Blog
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            In-depth guides, industry benchmarks, and expert advice for creators, entrepreneurs, and health enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-slate-100 group-hover:bg-indigo-50 transition-colors" />
              <div className="p-8 flex flex-col flex-grow">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest rounded-full w-fit mb-4">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-500 mb-6 flex-grow line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <div className="flex items-center text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                    <Calendar className="w-3 h-3 mr-1.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center text-xs font-bold text-indigo-600">
                    Read More
                    <ArrowRight className="w-3 h-3 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
