import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaq } from '../data/services';

interface FaqAccordionProps {
  items: ServiceFaq[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-base sm:text-lg text-[#0B2545] hover:text-[#C8102E] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#C8102E]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
