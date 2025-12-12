'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import NewHeader from '@/components/NewHeader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <NewHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 lg:ml-64 min-h-screen p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

