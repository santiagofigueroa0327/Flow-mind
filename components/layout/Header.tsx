'use client';

import Link from 'next/link';
import { Brain } from 'lucide-react';

export default function Header() {
  return (
    <header className="md:hidden fixed top-0 left-0 right-0 z-50
      bg-flow-base/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-flow-accent to-flow-violet
            flex items-center justify-center">
            <Brain size={14} className="text-white" />
          </div>
          <span className="font-display text-lg text-flow-text">FlowMind</span>
        </Link>
      </div>
    </header>
  );
}
