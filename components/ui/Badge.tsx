'use client';

import type { Context, EntryType } from '@/types';

interface BadgeProps {
  context?: Context;
  entryType?: EntryType;
  className?: string;
}

const contextStyles: Record<Context, string> = {
  viva: 'bg-flow-viva/15 text-flow-viva border-flow-viva/30',
  karatchash: 'bg-flow-karatchash/15 text-flow-karatchash border-flow-karatchash/30',
  nubo: 'bg-flow-nubo/15 text-flow-nubo border-flow-nubo/30',
  korflow: 'bg-flow-korflow/15 text-flow-korflow border-flow-korflow/30',
  personal: 'bg-flow-personal/15 text-flow-personal border-flow-personal/30',
};

const contextLabels: Record<Context, string> = {
  viva: 'Viva',
  karatchash: 'KaratCash',
  nubo: 'Nubo',
  korflow: 'korFlow',
  personal: 'Personal',
};

const typeLabels: Record<EntryType, string> = {
  idea: 'Idea',
  task: 'Task',
  note: 'Note',
  instruction: 'Instruction',
  reference: 'Reference',
};

export default function Badge({ context, entryType, className = '' }: BadgeProps) {
  if (context) {
    return (
      <span
        className={`
          inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
          border ${contextStyles[context]} ${className}
        `}
      >
        {contextLabels[context]}
      </span>
    );
  }

  if (entryType) {
    return (
      <span
        className={`
          inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium
          bg-white/5 text-flow-muted border border-white/10 ${className}
        `}
      >
        {typeLabels[entryType]}
      </span>
    );
  }

  return null;
}
