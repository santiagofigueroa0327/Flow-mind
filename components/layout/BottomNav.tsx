'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Brain, PenLine, List, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Brain },
  { href: '/capture', label: 'Capture', icon: PenLine },
  { href: '/entries', label: 'Entries', icon: List },
  { href: '/process', label: 'Process', icon: Zap },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50
      bg-flow-surface/90 backdrop-blur-xl border-t border-white/[0.06]
      safe-area-pb">
      <ul className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`
                  flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl
                  transition-all duration-200
                  ${isActive
                    ? 'text-flow-accent'
                    : 'text-flow-muted'
                  }
                `}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
