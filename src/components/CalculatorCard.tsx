import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator as CalcIcon } from 'lucide-react';
import type { Calculator } from '../data/calculators';

interface CalculatorCardProps {
  calculator: Calculator;
}

export const CalculatorCard: React.FC<CalculatorCardProps> = ({ calculator }) => {
  return (
    <Link
      to={`/calculator/${calculator.id}`}
      className="group p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col h-full"
    >
      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors duration-300">
        <CalcIcon className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
        {calculator.title}
      </h3>
      <p className="text-sm text-slate-500 mb-6 flex-grow">
        {calculator.description}
      </p>
      <div className="flex items-center text-sm font-semibold text-indigo-600">
        Calculate Now
        <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};
