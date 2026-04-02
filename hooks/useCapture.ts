'use client';

import { useState, useCallback, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import type { Context, ContextDetectionResult } from '@/types';

export function useCapture() {
  const [isSaving, setIsSaving] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [suggestedContext, setSuggestedContext] = useState<Context | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const saveEntry = useCallback(async (content: string, context: Context) => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('entries')
        .insert({
          content,
          context,
          status: 'raw',
        });

      if (error) throw error;
      setSuggestedContext(null);
    } finally {
      setIsSaving(false);
    }
  }, []);

  const detectContext = useCallback(async (text: string) => {
    if (text.length < 10) {
      setSuggestedContext(null);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setIsDetecting(true);
      try {
        const res = await fetch('/api/detect-context', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });

        if (res.ok) {
          const data: ContextDetectionResult = await res.json();
          if (data.confidence >= 0.7) {
            setSuggestedContext(data.context);
          } else {
            setSuggestedContext(null);
          }
        }
      } catch {
        // AI detection is optional
      } finally {
        setIsDetecting(false);
      }
    }, 800);
  }, []);

  return {
    isSaving,
    isDetecting,
    suggestedContext,
    saveEntry,
    detectContext,
  };
}
