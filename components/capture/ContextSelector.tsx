'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Leaf, Gem, Cloud, Workflow, User } from 'lucide-react';
import type { Context } from '@/types';
import { CONTEXTS } from '@/types';

const iconMap: Record<string, React.ElementType> = {
  Leaf,
  Gem,
  Cloud,
  Workflow,
  User,
};

interface ContextSelectorProps {
  selected: Context;
  suggested?: Context | null;
  onSelect: (context: Context) => void;
}

export default function ContextSelector({ selected, suggested, onSelect }: ContextSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.context-pill', {
      scale: 0.8,
      autoAlpha: 0,
      duration: 0.3,
      stagger: 0.05,
      ease: 'back.out(1.7)',
    });
  }, { scope: containerRef });

  const handleSelect = (context: Context, e: React.MouseEvent<HTMLButtonElement>) => {
    const pill = e.currentTarget;
    gsap.fromTo(pill,
      { scale: 0.95 },
      { scale: 1, duration: 0.3, ease: 'back.out(2)' }
    );
    onSelect(context);
  };

  return (
    <div ref={containerRef} className="flex gap-2 overflow-x-auto py-2 px-1 scrollbar-hide">
      {CONTEXTS.map(({ value, label, color, icon }) => {
        const Icon = iconMap[icon];
        const isSelected = selected === value;
        const isSuggested = suggested === value && !isSelected;

        return (
          <button
            key={value}
            onClick={(e) => handleSelect(value, e)}
            className={`
              context-pill flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm
              font-medium whitespace-nowrap transition-all duration-200 cursor-pointer
              border
              ${isSelected
                ? 'border-current shadow-lg'
                : isSuggested
                  ? 'border-current/30 bg-current/5'
                  : 'border-white/[0.06] bg-white/[0.03] text-flow-muted hover:bg-white/[0.06]'
              }
            `}
            style={{
              color: isSelected || isSuggested ? color : undefined,
              boxShadow: isSelected ? `0 0 20px ${color}25` : undefined,
            }}
          >
            <Icon size={14} />
            <span>{label}</span>
            {isSuggested && (
              <span className="text-[10px] opacity-60 ml-0.5">AI</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
