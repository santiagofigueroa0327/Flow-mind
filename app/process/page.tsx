'use client';

import { Zap } from 'lucide-react';

export default function ProcessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] md:min-h-screen px-4">
      <div className="glass-card p-8 text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-flow-violet/10 flex items-center justify-center mx-auto mb-4">
          <Zap size={28} className="text-flow-violet" />
        </div>
        <h1 className="font-display text-2xl text-flow-text mb-2">
          AI Processing
        </h1>
        <p className="text-sm text-flow-muted">
          Coming in Phase 2. Process your captured entries into actionable tasks,
          notes, and instructions — all powered by AI.
        </p>
      </div>
    </div>
  );
}
