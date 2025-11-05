'use client';

import React, { useEffect, useState } from 'react';
import { performanceMetrics } from '@/lib/performance';

interface PerformanceData {
  lcp: number | null;
  fid: number | null;
  cls: number | null;
  fcp: number | null;
  ttfb: number | null;
  nfcScanTime: number | null;
  walletConnectionTime: number | null;
  pageLoadTime: number | null;
}

interface PerformanceMonitorProps {
  enabled?: boolean;
  onMetricsUpdate?: (_metrics: PerformanceData) => void;
}

export function PerformanceMonitor({ 
  enabled = process.env.NODE_ENV === 'development',
  onMetricsUpdate 
}: PerformanceMonitorProps) {
  const [metrics, setMetrics] = useState<PerformanceData>({
    lcp: null,
    fid: null,
    cls: null,
    fcp: null,
    ttfb: null,
    nfcScanTime: null,
    walletConnectionTime: null,
    pageLoadTime: null,
  });

  useEffect(() => {
    if (!enabled) return;

    // Measure Core Web Vitals
    const measureWebVitals = () => {
      // Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        setMetrics(prev => ({ ...prev, lcp: lastEntry.startTime }));
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay (FID)
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          setMetrics(prev => ({ ...prev, fid: entry.processingStart - entry.startTime }));
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            setMetrics(prev => ({ ...prev, cls: clsValue }));
          }
        });
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // First Contentful Paint (FCP)
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.name === 'first-contentful-paint') {
            setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
          }
        });
      });
      fcpObserver.observe({ entryTypes: ['paint'] });

      // Time to First Byte (TTFB)
      const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigationEntry) {
        setMetrics(prev => ({ ...prev, ttfb: navigationEntry.responseStart - navigationEntry.requestStart }));
      }

      // Page Load Time
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      setMetrics(prev => ({ ...prev, pageLoadTime: loadTime }));

      return () => {
        lcpObserver.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
        fcpObserver.disconnect();
      };
    };

    const cleanup = measureWebVitals();

    return cleanup;
  }, [enabled]);

  // Custom performance measurements
  const measureNFCScanTime = (startTime: number, endTime: number) => {
    const scanTime = endTime - startTime;
    setMetrics(prev => ({ ...prev, nfcScanTime: scanTime }));
    return scanTime;
  };

  const measureWalletConnectionTime = (startTime: number, endTime: number) => {
    const connectionTime = endTime - startTime;
    setMetrics(prev => ({ ...prev, walletConnectionTime: connectionTime }));
    return connectionTime;
  };

  // Check if metrics meet performance thresholds
  const checkPerformanceThresholds = () => {
    const issues: string[] = [];

    if (metrics.lcp && metrics.lcp > performanceMetrics.thresholds.LCP * 1000) {
      issues.push(`LCP is ${(metrics.lcp / 1000).toFixed(2)}s (threshold: ${performanceMetrics.thresholds.LCP}s)`);
    }

    if (metrics.fid && metrics.fid > performanceMetrics.thresholds.FID) {
      issues.push(`FID is ${metrics.fid.toFixed(2)}ms (threshold: ${performanceMetrics.thresholds.FID}ms)`);
    }

    if (metrics.cls && metrics.cls > performanceMetrics.thresholds.CLS) {
      issues.push(`CLS is ${metrics.cls.toFixed(3)} (threshold: ${performanceMetrics.thresholds.CLS})`);
    }

    if (metrics.fcp && metrics.fcp > performanceMetrics.thresholds.FCP * 1000) {
      issues.push(`FCP is ${(metrics.fcp / 1000).toFixed(2)}s (threshold: ${performanceMetrics.thresholds.FCP}s)`);
    }

    if (metrics.ttfb && metrics.ttfb > performanceMetrics.thresholds.TTFB * 1000) {
      issues.push(`TTFB is ${(metrics.ttfb / 1000).toFixed(2)}s (threshold: ${performanceMetrics.thresholds.TTFB}s)`);
    }

    if (metrics.nfcScanTime && metrics.nfcScanTime > performanceMetrics.customMetrics.nfcScanTime) {
      issues.push(`NFC scan time is ${metrics.nfcScanTime}ms (threshold: ${performanceMetrics.customMetrics.nfcScanTime}ms)`);
    }

    if (metrics.walletConnectionTime && metrics.walletConnectionTime > performanceMetrics.customMetrics.walletConnectionTime) {
      issues.push(`Wallet connection time is ${metrics.walletConnectionTime}ms (threshold: ${performanceMetrics.customMetrics.walletConnectionTime}ms)`);
    }

    if (metrics.pageLoadTime && metrics.pageLoadTime > performanceMetrics.customMetrics.pageLoadTime) {
      issues.push(`Page load time is ${metrics.pageLoadTime}ms (threshold: ${performanceMetrics.customMetrics.pageLoadTime}ms)`);
    }

    return issues;
  };

  // Report metrics to analytics or logging service
  const reportMetrics = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      // Google Analytics 4
      (window as any).gtag('event', 'performance_metrics', {
        lcp: metrics.lcp,
        fid: metrics.fid,
        cls: metrics.cls,
        fcp: metrics.fcp,
        ttfb: metrics.ttfb,
        nfc_scan_time: metrics.nfcScanTime,
        wallet_connection_time: metrics.walletConnectionTime,
        page_load_time: metrics.pageLoadTime,
      });
    }

    // Console logging for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Performance Metrics:', metrics);
      const issues = checkPerformanceThresholds();
      if (issues.length > 0) {
        console.warn('Performance Issues:', issues);
      }
    }
  };

  // Report metrics when they change
  useEffect(() => {
    if (Object.values(metrics).some(value => value !== null)) {
      reportMetrics();
      onMetricsUpdate?.(metrics);
    }
  }, [metrics, onMetricsUpdate, reportMetrics]);

  // Expose measurement functions globally for use in other components
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).measureNFCScanTime = measureNFCScanTime;
      (window as any).measureWalletConnectionTime = measureWalletConnectionTime;
    }
  }, []);

  // Development-only performance display
  if (process.env.NODE_ENV === 'development' && enabled) {
    return (
      <div className="fixed bottom-4 right-4 bg-black bg-opacity-80 text-white p-4 rounded-lg text-xs font-mono max-w-xs">
        <div className="font-bold mb-2">Performance Metrics</div>
        <div className="space-y-1">
          {metrics.lcp && (
            <div className={metrics.lcp > performanceMetrics.thresholds.LCP * 1000 ? 'text-red-400' : 'text-green-400'}>
              LCP: {(metrics.lcp / 1000).toFixed(2)}s
            </div>
          )}
          {metrics.fid && (
            <div className={metrics.fid > performanceMetrics.thresholds.FID ? 'text-red-400' : 'text-green-400'}>
              FID: {metrics.fid.toFixed(2)}ms
            </div>
          )}
          {metrics.cls && (
            <div className={metrics.cls > performanceMetrics.thresholds.CLS ? 'text-red-400' : 'text-green-400'}>
              CLS: {metrics.cls.toFixed(3)}
            </div>
          )}
          {metrics.fcp && (
            <div className={metrics.fcp > performanceMetrics.thresholds.FCP * 1000 ? 'text-red-400' : 'text-green-400'}>
              FCP: {(metrics.fcp / 1000).toFixed(2)}s
            </div>
          )}
          {metrics.ttfb && (
            <div className={metrics.ttfb > performanceMetrics.thresholds.TTFB * 1000 ? 'text-red-400' : 'text-green-400'}>
              TTFB: {(metrics.ttfb / 1000).toFixed(2)}s
            </div>
          )}
          {metrics.nfcScanTime && (
            <div className={metrics.nfcScanTime > performanceMetrics.customMetrics.nfcScanTime ? 'text-red-400' : 'text-green-400'}>
              NFC: {metrics.nfcScanTime}ms
            </div>
          )}
          {metrics.walletConnectionTime && (
            <div className={metrics.walletConnectionTime > performanceMetrics.customMetrics.walletConnectionTime ? 'text-red-400' : 'text-green-400'}>
              Wallet: {metrics.walletConnectionTime}ms
            </div>
          )}
          {metrics.pageLoadTime && (
            <div className={metrics.pageLoadTime > performanceMetrics.customMetrics.pageLoadTime ? 'text-red-400' : 'text-green-400'}>
              Load: {metrics.pageLoadTime}ms
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}

export default PerformanceMonitor;
