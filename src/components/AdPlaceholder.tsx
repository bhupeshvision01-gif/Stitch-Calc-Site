import React from 'react';
import { cn } from '../lib/utils';

interface AdPlaceholderProps {
  type: 'banner' | 'sidebar' | 'content';
  className?: string;
}

export function AdPlaceholder({ type, className }: AdPlaceholderProps) {
  const styles = {
    banner: 'w-full h-24 md:h-32',
    sidebar: 'w-full h-[600px]',
    content: 'w-full h-48',
  };

  return (
    <div className={cn(
      'bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs font-medium uppercase tracking-widest',
      styles[type],
      className
    )}>
      Advertisement
    </div>
  );
}
