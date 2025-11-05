'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CurrencyDollarIcon,
  LockClosedIcon,
  ClockIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { useBlockchain } from '@/contexts/blockchain-context';

// Types
interface StakingPool {
  id: string;
  name: string;
  token: string;
  apy: number;
  tvl: number;
  staked: number;
  rewards: number;
  lockPeriod: number;
  minStake: number;
  maxStake: number;
  isActive: boolean;
}

interface YieldFarm {
  id: string;
  name: string;
  tokens: string[];
  apy: number;
  tvl: number;
  rewards: number;
  multiplier: number;
  isActive: boolean;
}

// Mock data
const stakingPools: StakingPool[] = [
  {
    id: 'monarch-staking',
    name: 'MONARCH Staking',
    token: 'MONARCH',
    apy: 25.5,
    tvl: 2500000,
    staked: 1000,
    rewards: 12.5,
    lockPeriod: 30,
    minStake: 100,
    maxStake: 100000,
    isActive: true,
  },
  {
    id: 'creator-staking',
    name: 'CREATOR Staking',
    token: 'CREATOR',
    apy: 18.2,
    tvl: 1200000,
    staked: 500,
    rewards: 8.2,
    lockPeriod: 14,
    minStake: 50,
    maxStake: 50000,
    isActive: true,
  },
  {
    id: 'social-staking',
    name: 'SOCIAL Staking',
    token: 'SOCIAL',
    apy: 15.8,
    tvl: 800000,
    staked: 2000,
    rewards: 15.8,
    lockPeriod: 7,
    minStake: 200,
    maxStake: 200000,
    isActive: true,
  },
];

const yieldFarms: YieldFarm[] = [
  {
    id: 'monarch-creator-lp',
    name: 'MONARCH-CREATOR LP',
    tokens: ['MONARCH', 'CREATOR'],
    apy: 45.2,
    tvl: 1800000,
    rewards: 22.6,
    multiplier: 2.0,
    isActive: true,
  },
  {
    id: 'monarch-social-lp',
    name: 'MONARCH-SOCIAL LP',
    tokens: ['MONARCH', 'SOCIAL'],
    apy: 38.7,
    tvl: 1500000,
    rewards: 19.4,
    multiplier: 1.8,
    isActive: true,
  },
  {
    id: 'creator-social-lp',
    name: 'CREATOR-SOCIAL LP',
    tokens: ['CREATOR', 'SOCIAL'],
    apy: 32.1,
    tvl: 900000,
    rewards: 16.1,
    multiplier: 1.5,
    isActive: true,
  },
];

export default function DeFiDashboard() {
  const { isConnected, address, tokenBalances, totalPortfolioValue } = useBlockchain();
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const [isStaking, setIsStaking] = useState(false);

  // Calculate total TVL
  const totalTVL = stakingPools.reduce((sum, pool) => sum + pool.tvl, 0) + 
                   yieldFarms.reduce((sum, farm) => sum + farm.tvl, 0);

  // Calculate average APY
  const averageAPY = (stakingPools.reduce((sum, pool) => sum + pool.apy, 0) + 
                     yieldFarms.reduce((sum, farm) => sum + farm.apy, 0)) / 
                    (stakingPools.length + yieldFarms.length);

  const handleStake = async (pool: StakingPool) => {
    if (!isConnected) return;
    
    setIsStaking(true);
    try {
      // TODO: Implement actual staking logic
      console.log(`Staking ${stakeAmount} ${pool.token} in ${pool.name}`);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStakeAmount('');
      setSelectedPool(null);
    } catch (error) {
      console.error('Staking failed:', error);
    } finally {
      setIsStaking(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatAPY = (apy: number) => {
    return `${apy.toFixed(1)}%`;
  };

  if (!isConnected) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <LockClosedIcon className="h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect Your Wallet</h3>
          <p className="text-gray-600 text-center mb-6">
            Connect your wallet to access DeFi features and start earning yield
          </p>
          <Button>Connect Wallet</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value Locked</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalTVL)}</p>
              </div>
              <CurrencyDollarIcon className="h-8 w-8 text-green-500" />
            </div>
            <div className="flex items-center mt-2">
              <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+12.4%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average APY</p>
                <p className="text-2xl font-bold text-gray-900">{formatAPY(averageAPY)}</p>
              </div>
              <ArrowTrendingUpIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-2">
              <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+2.1%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Your Portfolio</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalPortfolioValue)}</p>
              </div>
              <ChartBarIcon className="h-8 w-8 text-purple-500" />
            </div>
            <div className="flex items-center mt-2">
              <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+4.7%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Pools</p>
                <p className="text-2xl font-bold text-gray-900">{stakingPools.length + yieldFarms.length}</p>
              </div>
              <LockClosedIcon className="h-8 w-8 text-orange-500" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">All active</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* DeFi Tabs */}
      <Tabs defaultValue="staking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="staking">Staking Pools</TabsTrigger>
          <TabsTrigger value="farming">Yield Farming</TabsTrigger>
        </TabsList>

        {/* Staking Pools */}
        <TabsContent value="staking" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stakingPools.map((pool) => (
              <Card key={pool.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{pool.name}</CardTitle>
                    <Badge variant={pool.isActive ? 'default' : 'secondary'}>
                      {pool.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <CardDescription>
                    Stake {pool.token} and earn {formatAPY(pool.apy)} APY
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">APY</p>
                      <p className="text-lg font-semibold text-green-600">{formatAPY(pool.apy)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">TVL</p>
                      <p className="text-lg font-semibold">{formatCurrency(pool.tvl)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Your Staked</p>
                      <p className="text-lg font-semibold">{pool.staked} {pool.token}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Rewards</p>
                      <p className="text-lg font-semibold text-blue-600">{pool.rewards.toFixed(2)} {pool.token}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`stake-${pool.id}`}>Stake Amount</Label>
                    <div className="flex space-x-2">
                      <Input
                        id={`stake-${pool.id}`}
                        type="number"
                        placeholder="0.0"
                        value={selectedPool?.id === pool.id ? stakeAmount : ''}
                        onChange={(e) => {
                          setSelectedPool(pool);
                          setStakeAmount(e.target.value);
                        }}
                      />
                      <Button
                        onClick={() => handleStake(pool)}
                        disabled={!stakeAmount || isStaking}
                        className="px-4"
                      >
                        {isStaking ? 'Staking...' : 'Stake'}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      <span>{pool.lockPeriod} days lock</span>
                    </div>
                    <div>
                      Min: {pool.minStake} {pool.token}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Yield Farming */}
        <TabsContent value="farming" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {yieldFarms.map((farm) => (
              <Card key={farm.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{farm.name}</CardTitle>
                    <Badge variant={farm.isActive ? 'default' : 'secondary'}>
                      {farm.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <CardDescription>
                    Provide liquidity and earn {formatAPY(farm.apy)} APY
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">APY</p>
                      <p className="text-lg font-semibold text-green-600">{formatAPY(farm.apy)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">TVL</p>
                      <p className="text-lg font-semibold">{formatCurrency(farm.tvl)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Multiplier</p>
                      <p className="text-lg font-semibold">{farm.multiplier}x</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Rewards</p>
                      <p className="text-lg font-semibold text-blue-600">{farm.rewards.toFixed(2)} MONARCH</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1" variant="outline">
                      Add Liquidity
                    </Button>
                    <Button className="flex-1">
                      Farm
                    </Button>
                  </div>

                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <span>Tokens: {farm.tokens.join(' + ')}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
