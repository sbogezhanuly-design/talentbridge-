'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/lib/store';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const loadFromStorage = useAuthStore((state) => state.loadFromStorage);

  useEffect(() => {
    setMounted(true);
    // Load auth from storage
    loadFromStorage();
    // Check for dark mode preference
    if (typeof window !== 'undefined') {
      const isDark = localStorage.getItem('darkMode') === 'true' || 
        (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        document.documentElement.classList.add('dark');
      }
    }
  }, [loadFromStorage]);

  if (!mounted) {
    return <>{children}</>;
  }

  return <>{children}</>;
}

