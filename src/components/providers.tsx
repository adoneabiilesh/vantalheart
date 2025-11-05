'use client';

import React from 'react';
import { TRPCProvider } from '@/components/trpc-provider';
import { ThemeProvider } from '@/components/theme-provider';
import { NotificationProvider } from '@/components/notification';
import { ErrorBoundary } from '@/components/error-boundary';
import { SessionProvider } from 'next-auth/react';
import { BlockchainProvider } from '@/contexts/blockchain-context';
import { AuthProvider } from '@/contexts/auth-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <SessionProvider>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <BlockchainProvider>
              <TRPCProvider>
                <NotificationProvider>
                  {children}
                </NotificationProvider>
              </TRPCProvider>
            </BlockchainProvider>
          </ThemeProvider>
        </AuthProvider>
      </SessionProvider>
    </ErrorBoundary>
  );
}
