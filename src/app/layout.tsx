import React from 'react';
import './globals.css';
import { ClientLayout } from '@/components/client-layout';
import PerformanceMonitor from '@/components/performance-monitor';

export const metadata = {
  title: 'VantelHeart - Cold Culture',
  description: 'Discover unique products from verified creators',
  keywords: 'fashion, clothing, streetwear, hoodies, tees, accessories',
  authors: [{ name: 'VantelHeart' }],
  openGraph: {
    title: 'VantelHeart - Cold Culture',
    description: 'Discover unique products from verified creators',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="font-primary">
      <body className="min-h-screen bg-white text-black">
        <ClientLayout>
          {children}
        </ClientLayout>
        <PerformanceMonitor />
      </body>
    </html>
  );
}
