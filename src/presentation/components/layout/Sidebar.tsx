// Layout Components - Sidebar
// Presentation Layer - Neutral Design (Grayscale Only)

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/presentation/components/ui/ThemeProvider';

const navItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/team', label: 'Team' },
  { href: '/task', label: 'Task' },
  { href: '/settings', label: 'Impostazioni' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <aside className="w-44 bg-white dark:bg-black border-r border-gray-200 dark:border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="h-12 flex items-center gap-2 px-4 border-b border-gray-200 dark:border-gray-800">
        <div className="w-4 h-4 bg-gray-900 dark:bg-white rounded-sm" />
        <span className="text-sm font-medium text-gray-900 dark:text-white">PM</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                block px-3 py-1.5 text-xs mb-0.5 rounded transition-colors
                ${isActive
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium'
                  : 'text-gray-500 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900'
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="p-2 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={toggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-1.5 text-xs text-gray-500 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900 rounded transition-colors"
        >
          <span>{theme === 'dark' ? '☀' : '🌙'}</span>
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </aside>
  );
}
