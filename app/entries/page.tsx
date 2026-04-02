'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import EntryList from '@/components/entries/EntryList';
import { useEntries } from '@/hooks/useEntries';

export default function EntriesPage() {
  const { entries, isLoading, archiveEntry } = useEntries();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.entries-header', {
      autoAlpha: 0,
      y: 16,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="px-4 md:px-8 py-8 max-w-3xl mx-auto">
      <div className="entries-header mb-6">
        <h1 className="font-display text-2xl md:text-3xl text-flow-text mb-1">
          Entries
        </h1>
        <p className="text-sm text-flow-muted">
          Everything you&apos;ve captured, organized and filterable.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-flow-accent/30 border-t-flow-accent rounded-full animate-spin" />
        </div>
      ) : (
        <EntryList
          entries={entries}
          onArchive={archiveEntry}
        />
      )}
    </div>
  );
}
