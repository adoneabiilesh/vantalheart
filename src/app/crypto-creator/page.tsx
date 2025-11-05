'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CurrencyDollarIcon,
  ChartBarIcon,
  UserGroupIcon,
  SparklesIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import { useBlockchain } from '@/contexts/blockchain-context';
import CompetitorAnalysis from '@/components/competitor-analysis';
import DeFiDashboard from '@/components/defi-dashboard';
import NFTMarketplace from '@/components/nft-marketplace';
import Governance from '@/components/governance';
import WearToEarn from '@/components/wear-to-earn';

// Live data types
interface TokenPrice {
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
}

interface PlatformStats {
  tvl: number;
  activeUsers: number;
  creatorTokens: number;
  totalVolume: number;
  nfcScans: number;
}

export default function CryptoCreatorPage() {
  const { isConnected, tokenBalances, totalPortfolioValue } = useBlockchain();
  const [activeTab, setActiveTab] = useState('overview');
  const [tokenPrices, setTokenPrices] = useState<TokenPrice[]>([]);
  const [platformStats] = useState<PlatformStats>({
    tvl: 12300000,
    activeUsers: 8942,
    creatorTokens: 156,
    totalVolume: 2450000,
    nfcScans: 125000,
  });

  // Mock live data updates
  useEffect(() => {
    const updatePrices = () => {
      setTokenPrices([
        {
          symbol: 'MONARCH',
          price: 0.45,
          change24h: 12.4,
          volume24h: 2400000,
          marketCap: 45000000,
        },
        {
          symbol: 'CREATOR',
          price: 1.25,
          change24h: -2.1,
          volume24h: 890000,
          marketCap: 12500000,
        },
        {
          symbol: 'SOCIAL',
          price: 0.08,
          change24h: 8.7,
          volume24h: 450000,
          marketCap: 8000000,
        },
      ]);
    };

    updatePrices();
    const interval = setInterval(updatePrices, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(num);
  };

  const formatPercentage = (num: number) => {
    return `${num > 0 ? '+' : ''}${num.toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              CryptoCreator
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Where Fashion Meets DeFi. The first fashion-native protocol with NFC wear-to-earn rewards.
            </p>
            
            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">{formatCurrency(platformStats.tvl)}</div>
                <div className="text-sm text-blue-100">Total Value Locked</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">{formatNumber(platformStats.activeUsers)}</div>
                <div className="text-sm text-blue-100">Active Users</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">{platformStats.creatorTokens}</div>
                <div className="text-sm text-blue-100">Creator Tokens</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">{formatNumber(platformStats.nfcScans)}</div>
                <div className="text-sm text-blue-100">NFC Scans</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Live Token Prices */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <ChartBarIcon className="h-6 w-6 mr-2" />
              Live Token Prices
            </CardTitle>
            <CardDescription>
              Real-time prices for CryptoCreator ecosystem tokens
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tokenPrices.map((token) => (
                <div key={token.symbol} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold">{token.symbol}</span>
                      <Badge variant="outline">Polygon zkEVM</Badge>
                    </div>
                    <div className={`flex items-center text-sm ${
                      token.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {token.change24h >= 0 ? (
                        <ArrowUpIcon className="h-4 w-4 mr-1" />
                      ) : (
                        <ArrowDownIcon className="h-4 w-4 mr-1" />
                      )}
                      {formatPercentage(token.change24h)}
                    </div>
                  </div>
                  <div className="text-2xl font-bold mb-1">${token.price}</div>
                  <div className="text-sm text-gray-600">
                    Vol: {formatCurrency(token.volume24h)} | MCap: {formatCurrency(token.marketCap)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Button asChild variant="outline" className="h-20 flex-col">
            <Link href="/crypto-creator/defi">
              <ChartBarIcon className="h-6 w-6 mb-2" />
              DeFi Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-20 flex-col">
            <Link href="/crypto-creator/nft-marketplace">
              <SparklesIcon className="h-6 w-6 mb-2" />
              NFT Marketplace
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-20 flex-col">
            <Link href="/crypto-creator/governance">
              <UserGroupIcon className="h-6 w-6 mb-2" />
              Governance
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-20 flex-col">
            <Link href="/crypto-creator/wear-to-earn">
              <SparklesIcon className="h-6 w-6 mb-2" />
              Wear-to-Earn
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-20 flex-col">
            <Link href="/crypto-creator/wallet">
              <CurrencyDollarIcon className="h-6 w-6 mb-2" />
              Wallet
            </Link>
          </Button>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="defi">DeFi</TabsTrigger>
            <TabsTrigger value="nft-market">NFT Market</TabsTrigger>
            <TabsTrigger value="governance">Governance</TabsTrigger>
            <TabsTrigger value="wear-to-earn">Wear-to-Earn</TabsTrigger>
            <TabsTrigger value="competitors">Competitors</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Platform Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <SparklesIcon className="h-6 w-6 mr-2" />
                    Platform Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Total Volume</p>
                      <p className="text-2xl font-bold">{formatCurrency(platformStats.totalVolume)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">NFC Scans Today</p>
                      <p className="text-2xl font-bold">{formatNumber(platformStats.nfcScans)}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• NFC wear-to-earn rewards</li>
                      <li>• Creator tokenization</li>
                      <li>• DeFi staking and farming</li>
                      <li>• Governance participation</li>
                      <li>• Physical-digital asset bridging</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Your Portfolio */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CurrencyDollarIcon className="h-6 w-6 mr-2" />
                    Your Portfolio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isConnected ? (
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold">{formatCurrency(totalPortfolioValue)}</p>
                        <p className="text-sm text-gray-600">Total Value</p>
                      </div>
                      
                      <div className="space-y-2">
                        {tokenBalances.map((token) => (
                          <div key={token.symbol} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{token.symbol}</span>
                              <span className="text-sm text-gray-600">{token.name}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold">{token.balanceFormatted}</div>
                              {token.usdValue && (
                                <div className="text-sm text-gray-600">
                                  {formatCurrency(token.usdValue)}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-600 mb-4">Connect your wallet to view portfolio</p>
                      <Button>Connect Wallet</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest transactions and platform updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">NFC Scan Reward</p>
                      <p className="text-xs text-gray-600">2 minutes ago</p>
                    </div>
                    <div className="text-green-600 font-semibold">+2.5 MONARCH</div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Staking Reward</p>
                      <p className="text-xs text-gray-600">1 hour ago</p>
                    </div>
                    <div className="text-blue-600 font-semibold">+12.5 MONARCH</div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">NFT Purchase</p>
                      <p className="text-xs text-gray-600">3 hours ago</p>
                    </div>
                    <div className="text-purple-600 font-semibold">Graffiti King #001</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DeFi Tab */}
          <TabsContent value="defi">
            <div className="space-y-6">
              <DeFiDashboard />
              <div className="text-center">
                <Button asChild>
                  <Link href="/crypto-creator/defi">View Full DeFi Dashboard</Link>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* NFT Market Tab */}
          <TabsContent value="nft-market">
            <div className="space-y-6">
              <NFTMarketplace />
              <div className="text-center">
                <Button asChild>
                  <Link href="/crypto-creator/nft-marketplace">View Full NFT Marketplace</Link>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Governance Tab */}
          <TabsContent value="governance">
            <div className="space-y-6">
              <Governance />
              <div className="text-center">
                <Button asChild>
                  <Link href="/crypto-creator/governance">View Full Governance</Link>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Wear-to-Earn Tab */}
          <TabsContent value="wear-to-earn">
            <div className="space-y-6">
              <WearToEarn />
              <div className="text-center">
                <Button asChild>
                  <Link href="/crypto-creator/wear-to-earn">View Full Wear-to-Earn</Link>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Competitors Tab */}
          <TabsContent value="competitors">
            <div className="space-y-6">
              <CompetitorAnalysis />
              <div className="text-center">
                <Button asChild>
                  <Link href="/crypto-creator/competitors">View Full Analysis</Link>
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
