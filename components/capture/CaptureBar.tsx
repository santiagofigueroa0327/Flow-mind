'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Send, Loader2 } from 'lucide-react';
import ContextSelector from './ContextSelector';
import AudioRecorder from './AudioRecorder';
import type { Context, ContextDetectionResult } from '@/types';

interface CaptureBarProps {
  onSave: (content: string, context: Context) => Promise<void>;
}

export default function CaptureBar({ onSave }: CaptureBarProps) {
  const [content, setContent] = useState('');
  const [context, setContext] = useState<Context>('personal');
  const [suggestedContext, setSuggestedContext] = useState<Context | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // GSAP: animated border glow on focus
  useGSAP(() => {
    if (containerRef.current) {
      gsap.set(containerRef.current, { '--border-opacity': 0 });
    }
  }, { scope: containerRef });

  const handleFocus = () => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        '--border-opacity': 1,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  const handleBlur = () => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        '--border-opacity': 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  // Auto-resize textarea
  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  }, []);

  // Context detection with debounce
  const detectContext = useCallback(async (text: string) => {
    if (text.length < 10) {
      setSuggestedContext(null);
      return;
    }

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
      // Silently fail — AI detection is optional
    } finally {
      setIsDetecting(false);
    }
  }, []);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);
    adjustHeight();

    // Debounced context detection
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => detectContext(value), 800);
  };

  const handleSubmit = async () => {
    const trimmed = content.trim();
    if (!trimmed || isSaving) return;

    setIsSaving(true);
    try {
      await onSave(trimmed, context);
      setContent('');
      setSuggestedContext(null);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }

      // Success animation
      if (containerRef.current) {
        gsap.fromTo(containerRef.current,
          { scale: 0.98 },
          { scale: 1, duration: 0.3, ease: 'back.out(2)' }
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTranscript = (transcript: string) => {
    setContent((prev) => (prev ? prev + ' ' + transcript : transcript));
    setIsTranscribing(false);
    adjustHeight();
  };

  // Cmd+K global shortcut
  useEffect(() => {
    const handleGlobalKeydown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        textareaRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalKeydown);
    return () => window.removeEventListener('keydown', handleGlobalKeydown);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-2xl mx-auto"
      style={{
        ['--border-opacity' as string]: 0,
      }}
    >
      <div
        className="glass-card p-4 relative overflow-hidden"
        style={{
          borderColor: `rgba(79, 142, 247, var(--border-opacity, 0))`,
          borderWidth: '1px',
          borderStyle: 'solid',
        }}
      >
        {/* Animated gradient border overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `linear-gradient(135deg, rgba(79,142,247,calc(0.1 * var(--border-opacity, 0))), rgba(167,139,250,calc(0.1 * var(--border-opacity, 0))), transparent)`,
          }}
        />

        <div className="relative">
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleContentChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="What's on your mind? Capture it here..."
            rows={1}
            className="w-full bg-transparent text-flow-text text-base resize-none
              placeholder:text-flow-muted/50 focus:outline-none leading-relaxed"
          />

          {/* Bottom bar: context + actions */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
            <ContextSelector
              selected={context}
              suggested={suggestedContext}
              onSelect={(ctx) => {
                setContext(ctx);
                setSuggestedContext(null);
              }}
            />

            <div className="flex items-center gap-2 flex-shrink-0 ml-3">
              {isDetecting && (
                <span className="text-[10px] text-flow-muted flex items-center gap-1">
                  <Loader2 size={10} className="animate-spin" />
                  AI
                </span>
              )}

              <AudioRecorder
                onTranscript={handleTranscript}
                isTranscribing={isTranscribing}
                onRecordingChange={setIsRecording}
              />

              <button
                onClick={handleSubmit}
                disabled={!content.trim() || isSaving}
                className="p-2.5 rounded-full bg-flow-accent text-white
                  disabled:opacity-30 disabled:cursor-not-allowed
                  hover:bg-flow-accent/90 transition-colors duration-200 cursor-pointer"
              >
                {isSaving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Keyboard hint */}
          <div className="flex justify-between mt-2">
            <span className="text-[10px] text-flow-muted/40">
              {isRecording ? 'Recording...' : 'Shift+Enter for new line'}
            </span>
            <span className="text-[10px] text-flow-muted/40 font-mono">
              {navigator?.platform?.includes('Mac') ? '⌘' : 'Ctrl'}+K to focus
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
