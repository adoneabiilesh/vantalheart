'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { polygonZkEvm, polygonZkEvmTestnet, TOKEN_CONFIGS, GAS_CONFIG } from '@/lib/polygon-config';
import { formatTokenAmount, parseTokenAmount } from '@/lib/polygon-config';

// Types
interface TokenBalance {
  symbol: string;
  name: string;
  balance: string;
  balanceFormatted: string;
  decimals: number;
  address: string;
  usdValue?: number;
}

interface GasInfo {
  gasPrice: number;
  gasPriceFormatted: string;
  estimatedCost: number;
  estimatedCostFormatted: string;
}

interface BlockchainContextType {
  // Connection state
  isConnected: boolean;
  isConnecting: boolean;
  address: string | undefined;
  chainId: number | undefined;
  
  // Balances
  ethBalance: string;
  tokenBalances: TokenBalance[];
  totalPortfolioValue: number;
  
  // Gas information
  gasInfo: GasInfo | null;
  
  // Network management
  isCorrectNetwork: boolean;
  switchToPolygonZkEvm: () => void;
  
  // Connection methods
  connectWallet: () => void;
  disconnectWallet: () => void;
  
  // Token operations
  refreshBalances: () => void;
  getTokenBalance: (symbol: string) => TokenBalance | undefined;
  
  // Error handling
  error: string | null;
  clearError: () => void;
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined);

// Provider component
interface BlockchainProviderProps {
  children: ReactNode;
}

export function BlockchainProvider({ children }: BlockchainProviderProps) {
  // Local state
  const [address, setAddress] = useState<string | undefined>();
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainId, setChainId] = useState<number | undefined>();
  const [tokenBalances, setTokenBalances] = useState<TokenBalance[]>([]);
  const [gasInfo, setGasInfo] = useState<GasInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ethBalance, setEthBalance] = useState<string>('0');
  
  // Check if connected to correct network
  const isCorrectNetwork = chainId === polygonZkEvm.id || chainId === polygonZkEvmTestnet.id;
  
  // Calculate total portfolio value (simplified)
  const totalPortfolioValue = tokenBalances.reduce((total, token) => {
    return total + (token.usdValue || 0);
  }, 0);
  
  // Connect wallet (mock implementation)
  const connectWallet = async () => {
    try {
      setError(null);
      setIsConnecting(true);
      
      // Mock wallet connection
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate successful connection
      setAddress('0x742d...9Ac2');
      setIsConnected(true);
      setChainId(polygonZkEvm.id);
      setEthBalance('1.245');
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };
  
  // Disconnect wallet
  const disconnectWallet = () => {
    try {
      setAddress(undefined);
      setIsConnected(false);
      setChainId(undefined);
      setTokenBalances([]);
      setGasInfo(null);
      setError(null);
      setEthBalance('0');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to disconnect wallet');
    }
  };
  
  // Switch to Polygon zkEVM
  const switchToPolygonZkEvm = async () => {
    try {
      setError(null);
      setChainId(polygonZkEvm.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to switch network');
    }
  };
  
  // Get token balance
  const getTokenBalance = (symbol: string): TokenBalance | undefined => {
    return tokenBalances.find(token => token.symbol === symbol);
  };
  
  // Refresh all balances
  const refreshBalances = async () => {
    if (!address || !isConnected) return;
    
    try {
      setError(null);
      
      // TODO: Implement token balance fetching from contracts
      // For now, we'll use mock data
      const mockTokenBalances: TokenBalance[] = [
        {
          symbol: 'MONARCH',
          name: 'Monarch Token',
          balance: '1000000000000000000000', // 1000 tokens
          balanceFormatted: '1,000.0',
          decimals: 18,
          address: TOKEN_CONFIGS.MONARCH.address,
          usdValue: 450, // $450
        },
        {
          symbol: 'CREATOR',
          name: 'Creator Token',
          balance: '500000000000000000000', // 500 tokens
          balanceFormatted: '500.0',
          decimals: 18,
          address: TOKEN_CONFIGS.CREATOR.address,
          usdValue: 250, // $250
        },
        {
          symbol: 'SOCIAL',
          name: 'Social Token',
          balance: '2000000000000000000000', // 2000 tokens
          balanceFormatted: '2,000.0',
          decimals: 18,
          address: TOKEN_CONFIGS.SOCIAL.address,
          usdValue: 100, // $100
        },
      ];
      
      setTokenBalances(mockTokenBalances);
      
      // Mock gas info
      setGasInfo({
        gasPrice: GAS_CONFIG.defaultGasPrice,
        gasPriceFormatted: `${GAS_CONFIG.defaultGasPrice} gwei`,
        estimatedCost: 0.0001, // Very low due to zkEVM
        estimatedCostFormatted: '$0.25',
      });
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh balances');
    }
  };
  
  // Clear error
  const clearError = () => setError(null);
  
  // Refresh balances when address changes
  useEffect(() => {
    if (address && isConnected) {
      refreshBalances();
    }
  }, [address, isConnected]);
  
  // Context value
  const contextValue: BlockchainContextType = {
    // Connection state
    isConnected,
    isConnecting,
    address,
    chainId,
    
    // Balances
    ethBalance,
    tokenBalances,
    totalPortfolioValue,
    
    // Gas information
    gasInfo,
    
    // Network management
    isCorrectNetwork,
    switchToPolygonZkEvm,
    
    // Connection methods
    connectWallet,
    disconnectWallet,
    
    // Token operations
    refreshBalances,
    getTokenBalance,
    
    // Error handling
    error,
    clearError,
  };
  
  return (
    <BlockchainContext.Provider value={contextValue}>
      {children}
    </BlockchainContext.Provider>
  );
}

// Hook to use blockchain context
export function useBlockchain() {
  const context = useContext(BlockchainContext);
  if (context === undefined) {
    throw new Error('useBlockchain must be used within a BlockchainProvider');
  }
  return context;
}

// Hook for token interactions
export function useToken(tokenSymbol: string) {
  const { getTokenBalance, refreshBalances } = useBlockchain();
  const token = getTokenBalance(tokenSymbol);
  
  const refreshTokenBalance = async () => {
    await refreshBalances();
  };
  
  return {
    token,
    refreshBalance: refreshTokenBalance,
    isLoading: !token,
  };
}

// Hook for gas estimation
export function useGasEstimation() {
  const { gasInfo, isConnected } = useBlockchain();
  
  const estimateTransactionCost = (gasLimit: number) => {
    if (!gasInfo) return null;
    
    const cost = (gasLimit * gasInfo.gasPrice) / 1e9;
    return {
      cost,
      costFormatted: `$${(cost * 2000).toFixed(2)}`, // Assuming $2000 ETH price
      gasLimit,
      gasPrice: gasInfo.gasPrice,
    };
  };
  
  return {
    gasInfo,
    estimateTransactionCost,
    isConnected,
  };
}
