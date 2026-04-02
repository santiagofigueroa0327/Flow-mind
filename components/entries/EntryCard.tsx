'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Mic, Archive, Zap, Clock } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import type { Entry } from '@/types';
import { STATUS_COLORS } from '@/types';

interface EntryCardProps {
  entry: Entry;
  onArchive?: (id: string) => void;
  onProcess?: (id: string) => void;
  index?: number;
}

export default function EntryCard({ entry, onArchive, onProcess, index = 0 }: EntryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        autoAlpha: 0,
        y: 24,
        duration: 0.6,
        delay: index * 0.08,
        ease: 'power2.out',
      });
    }
  }, { scope: cardRef });

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      ref={cardRef}
      className="flow-card glass-card p-4 group hover:bg-white/[0.03] transition-colors duration-200"
    >
      {/* Header: context badge + type + status dot */}
      <div className="flex items-center gap-2 mb-2">
        <Badge context={entry.context} />
        {entry.entry_type && <Badge entryType={entry.entry_type} />}
        <div className="flex-1" />
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: STATUS_COLORS[entry.status] }}
          title={entry.status}
        />
      </div>

      {/* Content */}
      <p className="text-sm text-flow-text/90 leading-relaxed line-clamp-3 mb-3">
        {entry.content}
      </p>

      {/* Footer: audio indicator + timestamp + actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {entry.audio_url && (
            <span className="flex items-center gap-1 text-xs text-flow-muted">
              <Mic size={12} />
              Audio
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-flow-muted font-mono">
            <Clock size={11} />
            {formatDate(entry.created_at)} {formatTime(entry.created_at)}
          </span>
        </div>

        {/* Hover actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {onProcess && entry.status === 'raw' && (
            <button
              onClick={() => onProcess(entry.id)}
              className="p-1.5 rounded-lg text-flow-accent hover:bg-flow-accent/10
                transition-colors duration-200 cursor-pointer"
              title="Process"
            >
              <Zap size={14} />
            </button>
          )}
          {onArchive && (
            <button
              onClick={() => onArchive(entry.id)}
              className="p-1.5 rounded-lg text-flow-muted hover:bg-white/5
                transition-colors duration-200 cursor-pointer"
              title="Archive"
            >
              <Archive size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
