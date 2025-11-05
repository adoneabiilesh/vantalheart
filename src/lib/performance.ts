// Performance optimization utilities

export const optimizeImages = {
  // Image optimization settings
  quality: 80,
  formats: ['image/webp', 'image/avif'],
  sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
};

export const lazyLoadConfig = {
  rootMargin: '50px 0px',
  threshold: 0.1,
};

// Debounce function for search and input handling
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (..._args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle function for scroll and resize events
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (..._args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Memoization for expensive calculations
export function memoize<T extends (...args: any[]) => any>(
  func: T
): (..._args: Parameters<T>) => ReturnType<T> {
  const cache = new Map();
  return (...args: Parameters<T>): ReturnType<T> => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = func(...args);
    cache.set(key, result);
    return result;
  };
}

// Virtual scrolling configuration
export const virtualScrollConfig = {
  itemHeight: 200,
  overscan: 5,
  containerHeight: 600,
};

// Bundle splitting recommendations
export const bundleSplitting = {
  // Split large components into separate chunks
  largeComponents: [
    'nft-marketplace',
    'defi-dashboard',
    'governance',
    'wear-to-earn',
  ],
  // Split vendor libraries
  vendorLibraries: [
    'react',
    'next',
    '@heroicons/react',
    '@supabase/supabase-js',
  ],
};

// Caching strategies
export const cacheConfig = {
  // Static assets cache
  staticAssets: {
    maxAge: 31536000, // 1 year
    immutable: true,
  },
  // API responses cache
  apiResponses: {
    maxAge: 300, // 5 minutes
    staleWhileRevalidate: 60, // 1 minute
  },
  // User data cache
  userData: {
    maxAge: 60, // 1 minute
    staleWhileRevalidate: 30, // 30 seconds
  },
};

// Performance monitoring
export const performanceMetrics = {
  // Core Web Vitals thresholds
  thresholds: {
    LCP: 2.5, // Largest Contentful Paint
    FID: 100, // First Input Delay
    CLS: 0.1, // Cumulative Layout Shift
    FCP: 1.8, // First Contentful Paint
    TTFB: 0.8, // Time to First Byte
  },
  // Custom metrics
  customMetrics: {
    nfcScanTime: 1000, // NFC scan should complete within 1 second
    walletConnectionTime: 2000, // Wallet connection within 2 seconds
    pageLoadTime: 3000, // Page should load within 3 seconds
  },
};

// Resource hints for preloading
export const resourceHints = {
  // Preload critical resources
  preload: [
    '/fonts/inter.woff2',
    '/images/logo.svg',
    '/api/health',
  ],
  // Prefetch likely next pages
  prefetch: [
    '/crypto-creator/defi',
    '/crypto-creator/nft-marketplace',
    '/crypto-creator/governance',
    '/crypto-creator/wear-to-earn',
  ],
  // DNS prefetch for external domains
  dnsPrefetch: [
    'api.polygon.technology',
    'api.coingecko.com',
    'api.opensea.io',
  ],
};

// Service Worker configuration
export const serviceWorkerConfig = {
  cacheName: 'cryptocreator-v1',
  strategies: {
    // Cache first for static assets
    static: 'CacheFirst',
    // Network first for API calls
    api: 'NetworkFirst',
    // Stale while revalidate for images
    images: 'StaleWhileRevalidate',
  },
  // Cache size limits
  limits: {
    maxEntries: 100,
    maxAgeSeconds: 86400, // 24 hours
  },
};

// Bundle analyzer configuration
export const bundleAnalyzer = {
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: false,
  generateStatsFile: true,
  statsFilename: 'bundle-stats.json',
  analyzerMode: 'static',
  reportFilename: 'bundle-report.html',
};

// Image optimization settings
export const imageOptimization = {
  // Next.js Image component settings
  nextImage: {
    quality: 80,
    priority: true, // For above-the-fold images
    placeholder: 'blur',
    blurDataURL: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=',
  },
  // Responsive image sizes
  sizes: {
    small: '(max-width: 640px) 100vw',
    medium: '(max-width: 1024px) 50vw',
    large: '33vw',
  },
  // Supported formats
  formats: ['image/webp', 'image/avif', 'image/jpeg', 'image/png'],
};

// Code splitting configuration
export const codeSplitting = {
  // Dynamic imports for large components
  dynamicImports: [
    'components/nft-marketplace',
    'components/defi-dashboard',
    'components/governance',
    'components/wear-to-earn',
  ],
  // Route-based splitting
  routes: {
    '/crypto-creator': 'crypto-creator',
    '/crypto-creator/defi': 'defi',
    '/crypto-creator/nft-marketplace': 'nft-marketplace',
    '/crypto-creator/governance': 'governance',
    '/crypto-creator/wear-to-earn': 'wear-to-earn',
  },
};

// Memory management
export const memoryManagement = {
  // Cleanup intervals
  cleanupInterval: 300000, // 5 minutes
  // Max cache size
  maxCacheSize: 50 * 1024 * 1024, // 50MB
  // Garbage collection hints
  gcHints: {
    aggressive: false,
    threshold: 0.8, // Trigger GC when 80% memory used
  },
};

// Error boundaries for performance
export const errorBoundaries = {
  // Retry configuration
  retry: {
    maxAttempts: 3,
    delay: 1000, // 1 second
    backoff: 2, // Exponential backoff
  },
  // Fallback components
  fallbacks: {
    nftMarketplace: 'components/loading',
    defiDashboard: 'components/loading',
    governance: 'components/loading',
    wearToEarn: 'components/loading',
  },
};

export default {
  optimizeImages,
  lazyLoadConfig,
  debounce,
  throttle,
  memoize,
  virtualScrollConfig,
  bundleSplitting,
  cacheConfig,
  performanceMetrics,
  resourceHints,
  serviceWorkerConfig,
  bundleAnalyzer,
  imageOptimization,
  codeSplitting,
  memoryManagement,
  errorBoundaries,
};
