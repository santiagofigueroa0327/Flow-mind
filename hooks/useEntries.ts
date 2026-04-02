'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Entry } from '@/types';

export function useEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('entries')
        .select('*')
        .neq('status', 'archived')
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setEntries((data as Entry[]) || []);
    } catch (err) {
      console.error('Failed to fetch entries:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const archiveEntry = useCallback(async (id: string) => {
    const { error } = await supabase
      .from('entries')
      .update({ status: 'archived' })
      .eq('id', id);

    if (!error) {
      setEntries((prev) => prev.filter((e) => e.id !== id));
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  // Real-time subscription for new entries
  useEffect(() => {
    const channel = supabase
      .channel('entries-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'entries' },
        (payload) => {
          setEntries((prev) => [payload.new as Entry, ...prev]);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'entries' },
        (payload) => {
          const updated = payload.new as Entry;
          if (updated.status === 'archived') {
            setEntries((prev) => prev.filter((e) => e.id !== updated.id));
          } else {
            setEntries((prev) =>
              prev.map((e) => (e.id === updated.id ? updated : e))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    entries,
    isLoading,
    fetchEntries,
    archiveEntry,
  };
}
