"use client";

import { useState } from "react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export default function Accordion({ items, defaultOpenId, className = "" }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`divide-y divide-outline/10 border border-outline/10 rounded-2xl bg-white shadow-sm overflow-hidden ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${item.id}`}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tertiary"
            >
              <span className="font-headline text-base sm:text-lg text-primary font-semibold leading-snug">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`material-symbols-outlined text-tertiary flex-shrink-0 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                expand_more
              </span>
            </button>
            <div
              id={`accordion-panel-${item.id}`}
              role="region"
              data-open={isOpen}
              className="accordion-content"
            >
              <div className="accordion-inner">
                <p className="px-5 sm:px-6 pb-5 text-sm text-on-surface-variant leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
