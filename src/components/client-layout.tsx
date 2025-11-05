'use client';

import React from 'react';
import { Providers } from '@/components/providers';
import { Navigation } from '@/components/navigation';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </Providers>
  );
}
