import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CALCULATORS } from '../data/calculators';
import { CalculatorCard } from '../components/CalculatorCard';
import { ChevronRight } from 'lucide-react';

export function CategoryPage() {
  const { category } = useParams();
  const filteredCalculators = CALCULATORS.filter(c => c.category === category);

  const categoryTitles: Record<string, string> = {
    creator: 'Creator Economy Tools',
    finance: 'Finance Calculators',
    business: 'Business & Marketing Tools',
    health: 'Health & Fitness Calculators',
    utility: 'Utility Tools'
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-medium text-slate-400 mb-8">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 capitalize">{category} Tools</span>
        </nav>

        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            {categoryTitles[category || ''] || 'Calculators'}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Explore our professional suite of {category} tools designed to help you calculate, analyze, and grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCalculators.map((calc) => (
            <CalculatorCard key={calc.id} calculator={calc} />
          ))}
        </div>

        {filteredCalculators.length === 0 && (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400">No calculators found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
