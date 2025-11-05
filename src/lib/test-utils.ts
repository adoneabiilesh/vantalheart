// Test utilities for CryptoCreator platform

import { Product, CreatorStats, Order, User } from '@/types/product';
import { NFCChipData, WearToEarnReward } from '@/lib/nfc';

// Mock data generators
export const generateMockProduct = (overrides: Partial<Product> = {}): Product => ({
  id: `product_${Date.now()}`,
  name: 'Test Product',
  description: 'A test product for development',
  price: 99.99,
  images: ['/test-image.jpg'],
  image: '/test-image.jpg',
  category: 'hoodies',
  nfc_enabled: true,
  creator_id: 'creator_123',
  published: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  sales: 0,
  status: 'ACTIVE',
  ...overrides,
});

export const generateMockUser = (overrides: Partial<User> = {}): User => ({
  id: `user_${Date.now()}`,
  name: 'Test User',
  email: 'test@example.com',
  username: 'testuser',
  bio: 'Test user bio',
  avatar: '/test-avatar.jpg',
  role: 'USER',
  walletAddress: '0x742d...9Ac2',
  verified: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  ...overrides,
});

export const generateMockCreatorStats = (overrides: Partial<CreatorStats> = {}): CreatorStats => ({
  totalSales: 100,
  totalRevenue: 10000,
  totalProducts: 5,
  totalFollowers: 1000,
  rating: 4.5,
  views: 5000,
  likes: 250,
  ...overrides,
});

export const generateMockOrder = (overrides: Partial<Order> = {}): Order => ({
  id: `order_${Date.now()}`,
  customer: 'Test Customer',
  product: 'Test Product',
  amount: 99.99,
  status: 'PENDING',
  date: new Date().toISOString(),
  ...overrides,
});

export const generateMockNFCChipData = (overrides: Partial<NFCChipData> = {}): NFCChipData => ({
  productName: 'Test Product',
  creatorId: 'creator_123',
  productId: 'product_123',
  wearToEarnEnabled: true,
  rewardToken: 'CREATOR',
  rewardAmount: 1,
  scanCount: 0,
  totalEarnings: 0,
  ...overrides,
});

export const generateMockWearToEarnReward = (overrides: Partial<WearToEarnReward> = {}): WearToEarnReward => ({
  tokenSymbol: 'CREATOR',
  amount: 1.5,
  timestamp: new Date().toISOString(),
  transactionHash: '0x123...abc',
  productId: 'product_123',
  nfcChipId: 'nfc_123',
  ...overrides,
});

// Test helpers
export const waitFor = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

export const mockFetch = (data: any, _delay: number = 100) => 
  () => 
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(data),
    });

export const mockLocalStorage = () => {
  const store: Record<string, string> = {};
  
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach(key => delete store[key]);
    },
  };
};

// Performance testing utilities
export const measurePerformance = async (fn: () => Promise<any> | any): Promise<number> => {
  const start = performance.now();
  await fn();
  const end = performance.now();
  return end - start;
};

export const mockPerformanceObserver = () => {
  const mockObserver = {
    observe: () => {},
    disconnect: () => {},
    takeRecords: () => [],
  };

  (global as any).PerformanceObserver = () => mockObserver;
  (global as any).performance = {
    now: () => Date.now(),
    getEntriesByType: () => [],
    timing: {
      navigationStart: 0,
      loadEventEnd: 1000,
    },
  };

  return mockObserver;
};

// Blockchain testing utilities
export const mockBlockchainContext = () => ({
  isConnected: true,
  isConnecting: false,
  address: '0x742d...9Ac2',
  chainId: 1101, // Polygon zkEVM
  ethBalance: '1.245',
  tokenBalances: [
    {
      symbol: 'MONARCH',
      name: 'Monarch Token',
      balance: '1000000000000000000000',
      balanceFormatted: '1,000.0',
      decimals: 18,
      address: '0x123...abc',
      usdValue: 450,
    },
  ],
  totalPortfolioValue: 450,
  gasInfo: {
    gasPrice: 0.1,
    gasPriceFormatted: '0.1 gwei',
    estimatedCost: 0.0001,
    estimatedCostFormatted: '$0.25',
  },
  isCorrectNetwork: true,
  switchToPolygonZkEvm: () => {},
  connectWallet: () => {},
  disconnectWallet: () => {},
  refreshBalances: () => {},
  getTokenBalance: () => undefined,
  error: null,
  clearError: () => {},
});

// Auth testing utilities
export const mockAuthContext = () => ({
  user: generateMockUser(),
  loading: false,
  signIn: () => {},
  signUp: () => {},
  signOut: () => {},
  updateProfile: () => {},
});

// Component testing utilities
export const createMockRouter = () => ({
  push: () => {},
  replace: () => {},
  prefetch: () => {},
  back: () => {},
  forward: () => {},
  refresh: () => {},
  pathname: '/',
  query: {},
  asPath: '/',
});

// API testing utilities
export const mockApiResponse = <T>(data: T, status: number = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: () => Promise.resolve(data),
  text: () => Promise.resolve(JSON.stringify(data)),
});

export const mockApiError = (message: string, status: number = 500) => ({
  ok: false,
  status,
  json: () => Promise.resolve({ error: message }),
  text: () => Promise.resolve(JSON.stringify({ error: message })),
});

// Form testing utilities
export const fillForm = (container: HTMLElement, data: Record<string, string>) => {
  Object.entries(data).forEach(([name, value]) => {
    const input = container.querySelector(`[name="${name}"]`) as HTMLInputElement;
    if (input) {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
};

export const submitForm = (container: HTMLElement) => {
  const form = container.querySelector('form');
  if (form) {
    form.dispatchEvent(new Event('submit', { bubbles: true }));
  }
};

// Validation testing utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateWalletAddress = (address: string): boolean => {
  const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
  return ethAddressRegex.test(address);
};

export const validateProductData = (product: Partial<Product>): string[] => {
  const errors: string[] = [];
  
  if (!product.name || product.name.trim().length === 0) {
    errors.push('Product name is required');
  }
  
  if (!product.price || product.price <= 0) {
    errors.push('Product price must be greater than 0');
  }
  
  if (!product.description || product.description.trim().length === 0) {
    errors.push('Product description is required');
  }
  
  if (!product.category || product.category.trim().length === 0) {
    errors.push('Product category is required');
  }
  
  if (!product.images || product.images.length === 0) {
    errors.push('At least one product image is required');
  }
  
  return errors;
};

// Integration testing utilities
export const testUserFlow = async (steps: Array<() => Promise<void>>) => {
  for (const step of steps) {
    try {
      await step();
    } catch (error) {
      console.error('Test step failed:', error);
      throw error;
    }
  }
};

export const testPerformanceThresholds = (metrics: Record<string, number>) => {
  const thresholds = {
    pageLoadTime: 3000,
    nfcScanTime: 1000,
    walletConnectionTime: 2000,
    apiResponseTime: 500,
  };
  
  const violations: string[] = [];
  
  Object.entries(metrics).forEach(([metric, value]) => {
    const threshold = thresholds[metric as keyof typeof thresholds];
    if (threshold && value > threshold) {
      violations.push(`${metric}: ${value}ms > ${threshold}ms`);
    }
  });
  
  return violations;
};

export default {
  generateMockProduct,
  generateMockUser,
  generateMockCreatorStats,
  generateMockOrder,
  generateMockNFCChipData,
  generateMockWearToEarnReward,
  waitFor,
  mockFetch,
  mockLocalStorage,
  measurePerformance,
  mockPerformanceObserver,
  mockBlockchainContext,
  mockAuthContext,
  createMockRouter,
  mockApiResponse,
  mockApiError,
  fillForm,
  submitForm,
  validateEmail,
  validateWalletAddress,
  validateProductData,
  testUserFlow,
  testPerformanceThresholds,
};
