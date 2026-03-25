import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  const sections = [
    {
      title: 'Tools',
      links: [
        { name: 'Creator Tools', href: '/category/creator' },
        { name: 'Finance Calculators', href: '/category/finance' },
        { name: 'Business Tools', href: '/category/business' },
        { name: 'Health Calculators', href: '/category/health' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Disclaimer', href: '/disclaimer' },
      ],
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">CreatorProfitLab</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Professional online tools and calculators for the modern creator economy. Optimized for accuracy and speed.
            </p>
          </div>
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-sm hover:text-indigo-400 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© 2024 CreatorProfitLab. All rights reserved. Built for creators, by creators.</p>
        </div>
      </div>
    </footer>
  );
}
