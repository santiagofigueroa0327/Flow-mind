'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Sparkles, PenLine, Clock } from 'lucide-react';
import CaptureBar from '@/components/capture/CaptureBar';
import EntryCard from '@/components/entries/EntryCard';
import { useEntries } from '@/hooks/useEntries';
import type { Context } from '@/types';

export default function HomePage() {
  const { entries, archiveEntry, fetchEntries } = useEntries();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.home-section', {
      autoAlpha: 0,
      y: 24,
      stagger: 0.12,
      duration: 0.6,
      ease: 'power2.out',
    });
  }, { scope: containerRef });

  const handleSave = async (content: string, context: Context) => {
    const res = await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, context }),
    });
    if (res.ok) {
      fetchEntries();
    }
  };

  const recentEntries = entries.slice(0, 5);
  const rawCount = entries.filter((e) => e.status === 'raw').length;
  const todayCount = entries.filter((e) => {
    const today = new Date();
    return new Date(e.created_at).toDateString() === today.toDateString();
  }).length;

  return (
    <div ref={containerRef} className="px-4 md:px-8 py-8 max-w-3xl mx-auto">
      {/* Welcome */}
      <div className="home-section mb-8">
        <h1 className="font-display text-3xl md:text-4xl text-flow-text mb-2">
          FlowMind
        </h1>
        <p className="text-flow-muted text-sm">
          Capture what&apos;s on your mind. AI handles the rest.
        </p>
      </div>

      {/* Quick stats */}
      <div className="home-section grid grid-cols-2 gap-3 mb-8">
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-flow-accent/10 flex items-center justify-center">
            <PenLine size={18} className="text-flow-accent" />
          </div>
          <div>
            <div className="text-2xl font-semibold text-flow-text font-mono">{todayCount}</div>
            <div className="text-xs text-flow-muted">Today</div>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-flow-violet/10 flex items-center justify-center">
            <Clock size={18} className="text-flow-violet" />
          </div>
          <div>
            <div className="text-2xl font-semibold text-flow-text font-mono">{rawCount}</div>
            <div className="text-xs text-flow-muted">Unprocessed</div>
          </div>
        </div>
      </div>

      {/* Capture */}
      <div className="home-section mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-flow-accent" />
          <h2 className="text-sm font-medium text-flow-muted uppercase tracking-wider">
            Quick Capture
          </h2>
        </div>
        <CaptureBar onSave={handleSave} />
      </div>

      {/* Recent entries */}
      {recentEntries.length > 0 && (
        <div className="home-section">
          <h2 className="text-sm font-medium text-flow-muted uppercase tracking-wider mb-4">
            Recent Entries
          </h2>
          <div className="space-y-3">
            {recentEntries.map((entry, i) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                index={i}
                onArchive={archiveEntry}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
