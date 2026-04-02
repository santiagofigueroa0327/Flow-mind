'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Brain, PenLine, List, Zap, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Brain },
  { href: '/capture', label: 'Capture', icon: PenLine },
  { href: '/entries', label: 'Entries', icon: List },
  { href: '/process', label: 'Process', icon: Zap },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (sidebarRef.current) {
      gsap.from('.nav-item', {
        autoAlpha: 0,
        x: -16,
        stagger: 0.06,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  }, { scope: sidebarRef });

  return (
    <aside
      ref={sidebarRef}
      className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 z-40
        bg-flow-surface/80 backdrop-blur-xl border-r border-white/[0.06]"
    >
      {/* Logo */}
      <div className="p-6 pb-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-flow-accent to-flow-violet
            flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <span className="font-display text-xl text-flow-text">FlowMind</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`
                    nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-flow-accent/10 text-flow-accent'
                      : 'text-flow-muted hover:text-flow-text hover:bg-white/[0.04]'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-flow-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom: keyboard hint */}
      <div className="p-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2 text-[10px] text-flow-muted/50 font-mono">
          <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">⌘K</kbd>
          <span>Quick capture</span>
        </div>
      </div>
    </aside>
  );
}
