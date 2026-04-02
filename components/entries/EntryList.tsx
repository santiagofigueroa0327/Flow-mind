'use client';

import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Inbox, Filter } from 'lucide-react';
import EntryCard from './EntryCard';
import type { Entry, Context, EntryStatus } from '@/types';
import { CONTEXTS } from '@/types';

type FilterType = 'all' | Context | 'unprocessed' | 'today' | 'week';

interface EntryListProps {
  entries: Entry[];
  onArchive?: (id: string) => void;
  onProcess?: (id: string) => void;
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  ...CONTEXTS.map((c) => ({ value: c.value as FilterType, label: c.label })),
  { value: 'unprocessed', label: 'Unprocessed' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
];

export default function EntryList({ entries, onArchive, onProcess }: EntryListProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const emptyRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (emptyRef.current && filteredEntries.length === 0) {
      gsap.from(emptyRef.current, {
        autoAlpha: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
      });
    }
  }, { dependencies: [entries.length] });

  const filteredEntries = entries.filter((entry) => {
    const now = new Date();
    const entryDate = new Date(entry.created_at);

    switch (activeFilter) {
      case 'all':
        return true;
      case 'unprocessed':
        return entry.status === 'raw';
      case 'today':
        return entryDate.toDateString() === now.toDateString();
      case 'week': {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return entryDate >= weekAgo;
      }
      default:
        return entry.context === activeFilter;
    }
  });

  // Group entries by date
  const grouped = filteredEntries.reduce<Record<string, Entry[]>>((acc, entry) => {
    const date = new Date(entry.created_at).toDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(entry);
    return acc;
  }, {});

  const formatGroupDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Filter bar */}
      <div className="flex gap-2 overflow-x-auto py-3 px-1 mb-4 scrollbar-hide">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setActiveFilter(value)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap
              transition-all duration-200 cursor-pointer border
              ${activeFilter === value
                ? 'bg-flow-accent/15 text-flow-accent border-flow-accent/30'
                : 'text-flow-muted border-white/[0.06] hover:bg-white/[0.04]'
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Entry count */}
      <div className="flex items-center gap-2 px-1 mb-3">
        <Filter size={14} className="text-flow-muted" />
        <span className="text-xs text-flow-muted">
          {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {/* Entries grouped by date */}
      {filteredEntries.length > 0 ? (
        <div className="space-y-6">
          {Object.entries(grouped)
            .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
            .map(([dateStr, dateEntries]) => (
              <div key={dateStr}>
                <h3 className="text-xs font-medium text-flow-muted uppercase tracking-wider mb-3 px-1">
                  {formatGroupDate(dateStr)}
                </h3>
                <div className="space-y-3">
                  {dateEntries
                    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                    .map((entry, i) => (
                      <EntryCard
                        key={entry.id}
                        entry={entry}
                        index={i}
                        onArchive={onArchive}
                        onProcess={onProcess}
                      />
                    ))}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div ref={emptyRef} className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-flow-accent/10 flex items-center justify-center mb-4">
            <Inbox size={28} className="text-flow-accent/60" />
          </div>
          <h3 className="text-lg font-display text-flow-text/80 mb-2">
            Nothing here yet
          </h3>
          <p className="text-sm text-flow-muted max-w-xs">
            Start capturing your thoughts — ideas, tasks, notes. Everything flows through here.
          </p>
        </div>
      )}
    </div>
  );
}
