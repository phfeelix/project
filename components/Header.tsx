// Header Component
"use client";

import { Menu, Sun, Moon, Server } from 'lucide-react';
import { useTheme } from '@/lib/theme-context';
import { Button } from '@/components/ui/button';
import { Brand } from './brand';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-[#202020] bg-white/95 dark:bg-[#141414] duration-200">
      <div className="flex h-16 w-full items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden hover:bg-orange-100 dark:hover:bg-orange-900/30"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5 text-gray-900 dark:text-gray-100" />
          </Button>
          <div className="flex items-center gap-2">
            <Brand />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-orange-100 dark:hover:bg-orange-900/30"
            onClick={toggleTheme}
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <Sun className="h-5 w-5 text-gray-300" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}