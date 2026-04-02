'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import CaptureBar from '@/components/capture/CaptureBar';
import { supabase } from '@/lib/supabase';
import type { Context } from '@/types';

export default function CapturePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.capture-content', {
      autoAlpha: 0,
      y: 20,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, { scope: containerRef });

  const handleSave = async (content: string, context: Context) => {
    const { error } = await supabase.from('entries').insert({
      content,
      context,
      status: 'raw',
    });
    if (error) console.error('Failed to save entry:', error);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] md:min-h-screen px-4"
    >
      <div className="capture-content w-full max-w-2xl">
        <h1 className="font-display text-2xl md:text-3xl text-center text-flow-text mb-2">
          What&apos;s flowing?
        </h1>
        <p className="text-sm text-flow-muted text-center mb-8">
          Capture any thought — text or voice. AI classifies it automatically.
        </p>
        <CaptureBar onSave={handleSave} />
      </div>
    </div>
  );
}
