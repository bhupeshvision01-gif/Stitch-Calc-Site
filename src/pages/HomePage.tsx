import React from 'react';
import { Link } from 'react-router-dom';
import { CALCULATORS } from '../data/calculators';
import { BLOG_POSTS } from '../data/blog';
import { CalculatorCard } from '../components/CalculatorCard';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { ArrowRight, Play, TrendingUp, Shield, Zap, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function HomePage() {
  const popularCalculators = CALCULATORS.slice(0, 3);
  const recentPosts = BLOG_POSTS.slice(0, 2);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-50/50 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
              100+ Free Professional Tools
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8">
              Free Online Calculators for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                Creators & Business
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              CreatorProfitLab provides editorial-grade calculators to help you analyze revenue, growth, and ROI with surgical precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/category/creator"
                className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center"
              >
                Explore Creator Tools
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/blog"
                className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 hover:border-indigo-600 transition-all flex items-center"
              >
                Read Monetization Guides
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Intro */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Calculators', value: '100+' },
              { label: 'Daily Users', value: '10k+' },
              { label: 'Accuracy', value: '99.9%' },
              { label: 'Cost', value: 'Free' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Calculators */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Popular Calculators</h2>
            <p className="text-slate-500">The most used tools by our community of creators and entrepreneurs.</p>
          </div>
          <Link to="/category/creator" className="mt-6 md:mt-0 text-indigo-600 font-bold flex items-center hover:underline">
            View All Tools <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularCalculators.map((calc) => (
            <CalculatorCard key={calc.id} calculator={calc} />
          ))}
        </div>
      </section>

      {/* Ad Placeholder */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <AdPlaceholder type="banner" />
      </div>

      {/* Categories */}
      <section className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 md:mx-8 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black mb-6">Browse by Category</h2>
            <p className="text-slate-400 text-lg">We've organized our tools into specialized departments to help you find exactly what you need.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: 'Creator', icon: Play, color: 'bg-red-500' },
              { name: 'Finance', icon: TrendingUp, color: 'bg-emerald-500' },
              { name: 'Business', icon: Zap, color: 'bg-amber-500' },
              { name: 'Health', icon: Heart, color: 'bg-rose-500' },
              { name: 'Utility', icon: Shield, color: 'bg-indigo-500' },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/category/${cat.name.toLowerCase()}`}
                className="group p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all text-center"
              >
                <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform', cat.color)}>
                  <cat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-lg">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Latest from the Lab</h2>
          <Link to="/blog" className="text-indigo-600 font-bold flex items-center hover:underline">
            Visit Blog <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {recentPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="group space-y-4">
              <div className="aspect-video bg-slate-100 rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{post.category}</span>
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
                <p className="text-slate-500 line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to Scale Your Profit?</h2>
            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">Join 10,000+ creators who use our tools to optimize their business every single day.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:w-80 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 focus:ring-2 focus:ring-white outline-none transition-all"
              />
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all">
                Join Newsletter
              </button>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
