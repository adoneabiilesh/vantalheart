// Polygon zkEVM Configuration for VantelHeart/CryptoCreator
// Note: This is a simplified configuration for demonstration purposes

// Polygon zkEVM Mainnet Configuration
export const polygonZkEvm = {
  id: 1101,
  name: 'Polygon zkEVM',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://zkevm-rpc.com'],
    },
    public: {
      http: ['https://zkevm-rpc.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Polygon zkEVM Explorer',
      url: 'https://zkevm.polygonscan.com',
    },
  },
  testnet: false,
};

// Polygon zkEVM Testnet Configuration (for development)
export const polygonZkEvmTestnet = {
  id: 1442,
  name: 'Polygon zkEVM Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.public.zkevm-test.net'],
    },
    public: {
      http: ['https://rpc.public.zkevm-test.net'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Polygon zkEVM Testnet Explorer',
      url: 'https://testnet-zkevm.polygonscan.com',
    },
  },
  testnet: true,
};

// Token configurations
export const TOKEN_CONFIGS = {
  MONARCH: {
    symbol: 'MONARCH',
    name: 'Monarch Token',
    decimals: 18,
    address: '0x0000000000000000000000000000000000000000', // Replace with actual contract address
    description: 'Platform governance and utility token',
    icon: '👑',
  },
  CREATOR: {
    symbol: 'CREATOR',
    name: 'Creator Token',
    decimals: 18,
    address: '0x0000000000000000000000000000000000000000', // Replace with actual contract address
    description: 'Creator community token',
    icon: '🎨',
  },
  SOCIAL: {
    symbol: 'SOCIAL',
    name: 'Social Token',
    decimals: 18,
    address: '0x0000000000000000000000000000000000000000', // Replace with actual contract address
    description: 'Social engagement and rewards token',
    icon: '💬',
  },
} as const;

// Gas price configuration
export const GAS_CONFIG = {
  // Gas price in gwei
  defaultGasPrice: 0.1, // Very low due to zkEVM efficiency
  maxGasPrice: 1.0,
  // Gas limits for different operations
  gasLimits: {
    transfer: 21000,
    tokenTransfer: 65000,
    nftMint: 200000,
    staking: 150000,
    governance: 300000,
  },
} as const;

// RPC endpoints with fallbacks
export const RPC_ENDPOINTS = [
  'https://zkevm-rpc.com',
  'https://polygon-zkevm.drpc.org',
  'https://zkevm-mainnet.g.alchemy.com/v2/demo',
] as const;

// Network configuration
export const NETWORK_CONFIG = {
  chainId: polygonZkEvm.id,
  chainName: polygonZkEvm.name,
  rpcUrls: RPC_ENDPOINTS,
  blockExplorerUrls: [polygonZkEvm.blockExplorers.default.url],
  nativeCurrency: polygonZkEvm.nativeCurrency,
} as const;

// Contract addresses (to be updated with actual deployed contracts)
export const CONTRACT_ADDRESSES = {
  // Core contracts
  MONARCH_TOKEN: '0x0000000000000000000000000000000000000000',
  CREATOR_FACTORY: '0x0000000000000000000000000000000000000000',
  NFT_MARKETPLACE: '0x0000000000000000000000000000000000000000',
  STAKING_POOL: '0x0000000000000000000000000000000000000000',
  GOVERNANCE: '0x0000000000000000000000000000000000000000',
  
  // DeFi contracts
  UNISWAP_V3_FACTORY: '0x0000000000000000000000000000000000000000',
  UNISWAP_V3_ROUTER: '0x0000000000000000000000000000000000000000',
  
  // Utility contracts
  NFC_SCANNER: '0x0000000000000000000000000000000000000000',
  REWARD_DISTRIBUTOR: '0x0000000000000000000000000000000000000000',
} as const;

// ABI fragments for common operations
export const COMMON_ABI = [
  // ERC20 standard functions
  {
    inputs: [],
    name: 'name',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'symbol',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'decimals',
    outputs: [{ internalType: 'uint8', name: '', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'address', name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'to', type: 'address' },
      { internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'transfer',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'spender', type: 'address' },
      { internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const;

// Utility functions
export const formatTokenAmount = (amount: string | number, decimals: number): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  const divisor = Math.pow(10, decimals);
  const wholePart = Math.floor(numAmount / divisor);
  const fractionalPart = numAmount % divisor;
  
  if (fractionalPart === 0) {
    return wholePart.toString();
  }
  
  const fractionalStr = fractionalPart.toString().padStart(decimals, '0');
  const trimmedFractional = fractionalStr.replace(/0+$/, '');
  
  return trimmedFractional ? `${wholePart}.${trimmedFractional}` : wholePart.toString();
};

export const parseTokenAmount = (amount: string, decimals: number): number => {
  const [wholePart, fractionalPart = ''] = amount.split('.');
  const paddedFractional = fractionalPart.padEnd(decimals, '0').slice(0, decimals);
  return parseFloat(wholePart + paddedFractional);
};

// Network validation
export const isValidChainId = (chainId: number): boolean => {
  return chainId === polygonZkEvm.id || chainId === polygonZkEvmTestnet.id;
};

// Gas estimation helpers
export const estimateGasForOperation = (operation: keyof typeof GAS_CONFIG.gasLimits): number => {
  return GAS_CONFIG.gasLimits[operation];
};

export const calculateGasCost = (gasLimit: number, gasPrice: number): number => {
  return (gasLimit * gasPrice) / 1e9; // Convert gwei to ETH
};
