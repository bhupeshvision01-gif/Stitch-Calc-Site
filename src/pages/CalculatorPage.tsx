import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CALCULATORS } from '../data/calculators';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { ChevronRight, Info, Calculator as CalcIcon } from 'lucide-react';

export function CalculatorPage() {
  const { id } = useParams();
  const calculator = CALCULATORS.find((c) => c.id === id);
  
  // Initialize values with default values from fields
  const [values, setValues] = React.useState<Record<string, any>>(() => {
    const initialValues: Record<string, any> = {};
    calculator?.fields.forEach(field => {
      if (field.defaultValue !== undefined) {
        initialValues[field.id] = field.defaultValue;
      }
    });
    return initialValues;
  });

  const [results, setResults] = React.useState<Record<string, any> | null>(null);

  if (!calculator) return <div>Calculator not found</div>;

  const handleInputChange = (id: string, value: any, type: string) => {
    const val = type === 'number' ? Number(value) : value;
    setValues(prev => ({ ...prev, [id]: val }));
  };

  const handleCalculate = () => {
    const res = calculator.calculate(values);
    setResults(res);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-medium text-slate-400 mb-8">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${calculator.category}`} className="capitalize hover:text-indigo-600">{calculator.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900">{calculator.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center">
                  <CalcIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{calculator.title}</h1>
                  <p className="text-slate-500 mt-1">{calculator.description}</p>
                </div>
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {calculator.fields.map((field) => (
                  <div key={field.id} className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">{field.label}</label>
                    {field.type === 'select' ? (
                      <select
                        className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all"
                        onChange={(e) => handleInputChange(field.id, e.target.value, 'select')}
                        value={values[field.id] || ''}
                      >
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all"
                        placeholder={field.placeholder}
                        value={values[field.id] || ''}
                        onChange={(e) => handleInputChange(field.id, e.target.value, field.type)}
                      />
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={handleCalculate}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200"
              >
                Calculate Results
              </button>

              {/* Results */}
              {results && (
                <div className="mt-12 p-8 bg-indigo-50 rounded-3xl border border-indigo-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-6">Calculation Results</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {Object.entries(results).map(([label, value]) => (
                      <div key={label}>
                        <p className="text-sm text-slate-500 mb-1">{label}</p>
                        <p className="text-3xl font-black text-slate-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Ad Placeholder */}
            <AdPlaceholder type="content" />

            {/* SEO Content & Formula */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-8">
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                  <Info className="w-5 h-5 mr-2 text-indigo-600" />
                  How it Works
                </h2>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="font-mono text-sm text-slate-600 mb-4">Formula: {calculator.formula}</p>
                  <p className="text-slate-600 text-sm italic">Example: {calculator.example}</p>
                </div>
              </section>

              <section className="prose prose-slate max-w-none">
                <h2 className="text-xl font-bold text-slate-900 mb-4">About {calculator.title}</h2>
                <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {calculator.seoContent}
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Related Tools</h3>
              <div className="space-y-4">
                {CALCULATORS.filter(c => c.category === calculator.category && c.id !== calculator.id).map(c => (
                  <Link key={c.id} to={`/calculator/${c.id}`} className="block p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <p className="font-bold text-slate-900 text-sm">{c.title}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{c.description}</p>
                  </Link>
                ))}
              </div>
            </div>
            <AdPlaceholder type="sidebar" />
          </div>
        </div>
      </div>
    </div>
  );
}
