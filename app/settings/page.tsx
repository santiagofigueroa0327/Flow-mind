'use client';

import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="px-4 md:px-8 py-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl md:text-3xl text-flow-text mb-1">
          Settings
        </h1>
        <p className="text-sm text-flow-muted">
          Configure your integrations and preferences.
        </p>
      </div>

      <div className="glass-card p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-flow-muted/10 flex items-center justify-center mx-auto mb-4">
          <Settings size={28} className="text-flow-muted" />
        </div>
        <p className="text-sm text-flow-muted">
          Integration settings for ClickUp, Google Calendar, and Apple Notes
          will be available in future phases.
        </p>
      </div>
    </div>
  );
}
