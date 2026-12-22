import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../utils/router';
import type { BreadcrumbItem } from '../utils/seo';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, tone = 'light' }) => {
  const textBase = tone === 'dark' ? 'text-white/75' : 'text-slate-500';
  const textActive = tone === 'dark' ? 'text-white' : 'text-[#0B2545]';
  const hoverText = tone === 'dark' ? 'hover:text-white' : 'hover:text-[#C8102E]';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs sm:text-sm ${textBase}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={`font-semibold ${textActive}`}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={`transition-colors ${hoverText}`}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
