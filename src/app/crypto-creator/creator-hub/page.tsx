'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeftIcon, SparklesIcon, CurrencyDollarIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useBlockchain } from '@/contexts/blockchain-context';

export default function CreatorHubPage() {
  const { isConnected, connectWallet } = useBlockchain();
  const [tokenForm, setTokenForm] = useState({
    symbol: '',
    name: '',
    description: '',
    initialSupply: '',
    launchFee: 2500,
  });
  const [nftForm, setNftForm] = useState({
    collectionName: '',
    description: '',
    totalSupply: '',
    mintPrice: '',
    launchFee: 1000,
  });

  const handleTokenLaunch = async () => {
    if (!isConnected) {
      await connectWallet();
      return;
    }
    // TODO: Implement token launch logic
    console.log('Launching token:', tokenForm);
  };

  const handleNFTLaunch = async () => {
    if (!isConnected) {
      await connectWallet();
      return;
    }
    // TODO: Implement NFT collection launch logic
    console.log('Launching NFT collection:', nftForm);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/crypto-creator">
                <Button variant="outline" size="sm">
                  <ArrowLeftIcon className="h-4 w-4 mr-2" />
                  Back to Overview
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Creator Hub</h1>
                <p className="text-gray-600">Launch your token and build your fashion community</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-500">
                Powered by Polygon zkEVM
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Creator Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Creators</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
                <UserGroupIcon className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Tokens Launched</p>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                </div>
                <CurrencyDollarIcon className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">NFT Collections</p>
                  <p className="text-2xl font-bold text-gray-900">234</p>
                </div>
                <SparklesIcon className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Volume</p>
                  <p className="text-2xl font-bold text-gray-900">$2.1M</p>
                </div>
                <ChartBarIcon className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Creator Tools */}
        <Tabs defaultValue="token" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="token">Launch Token</TabsTrigger>
            <TabsTrigger value="nft">Create NFT Collection</TabsTrigger>
          </TabsList>

          {/* Token Launch */}
          <TabsContent value="token">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Launch Your Creator Token</CardTitle>
                  <CardDescription>
                    Create your own creator token with customizable tokenomics and governance features
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="token-symbol">Token Symbol</Label>
                    <Input
                      id="token-symbol"
                      placeholder="e.g., CREATOR"
                      value={tokenForm.symbol}
                      onChange={(e) => setTokenForm({ ...tokenForm, symbol: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="token-name">Token Name</Label>
                    <Input
                      id="token-name"
                      placeholder="e.g., Creator Token"
                      value={tokenForm.name}
                      onChange={(e) => setTokenForm({ ...tokenForm, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="token-description">Description</Label>
                    <Textarea
                      id="token-description"
                      placeholder="Describe your token and its utility..."
                      value={tokenForm.description}
                      onChange={(e) => setTokenForm({ ...tokenForm, description: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="initial-supply">Initial Supply</Label>
                    <Input
                      id="initial-supply"
                      type="number"
                      placeholder="1000000"
                      value={tokenForm.initialSupply}
                      onChange={(e) => setTokenForm({ ...tokenForm, initialSupply: e.target.value })}
                    />
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Launch Fee</span>
                      <span className="text-lg font-bold text-blue-600">
                        {tokenForm.launchFee} MONARCH
                      </span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">
                      ~${(tokenForm.launchFee * 0.45).toFixed(2)} USD
                    </p>
                  </div>

                  <Button 
                    onClick={handleTokenLaunch}
                    className="w-full"
                    disabled={!tokenForm.symbol || !tokenForm.name || !tokenForm.initialSupply}
                  >
                    {isConnected ? 'Launch Token' : 'Connect Wallet & Launch'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Token Features</CardTitle>
                  <CardDescription>
                    What you get with your creator token
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Custom tokenomics and supply</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Governance voting rights</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Staking and yield farming</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Community management tools</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Integration with DeFi protocols</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Analytics and insights</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Success Stories</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>@SofiaMilano</span>
                        <span className="text-green-600">+245%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>@StreetArtDAO</span>
                        <span className="text-green-600">+189%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>@UrbanFashion</span>
                        <span className="text-green-600">+156%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* NFT Collection */}
          <TabsContent value="nft">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create NFT Collection</CardTitle>
                  <CardDescription>
                    Launch NFC-enabled fashion NFTs with utility and exclusive access
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="collection-name">Collection Name</Label>
                    <Input
                      id="collection-name"
                      placeholder="e.g., My Fashion Collection"
                      value={nftForm.collectionName}
                      onChange={(e) => setNftForm({ ...nftForm, collectionName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nft-description">Description</Label>
                    <Textarea
                      id="nft-description"
                      placeholder="Describe your NFT collection..."
                      value={nftForm.description}
                      onChange={(e) => setNftForm({ ...nftForm, description: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="total-supply">Total Supply</Label>
                    <Input
                      id="total-supply"
                      type="number"
                      placeholder="100"
                      value={nftForm.totalSupply}
                      onChange={(e) => setNftForm({ ...nftForm, totalSupply: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mint-price">Mint Price (ETH)</Label>
                    <Input
                      id="mint-price"
                      type="number"
                      step="0.01"
                      placeholder="0.1"
                      value={nftForm.mintPrice}
                      onChange={(e) => setNftForm({ ...nftForm, mintPrice: e.target.value })}
                    />
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Launch Fee</span>
                      <span className="text-lg font-bold text-purple-600">
                        {nftForm.launchFee} MONARCH
                      </span>
                    </div>
                    <p className="text-sm text-purple-600 mt-1">
                      ~${(nftForm.launchFee * 0.45).toFixed(2)} USD
                    </p>
                  </div>

                  <Button 
                    onClick={handleNFTLaunch}
                    className="w-full"
                    disabled={!nftForm.collectionName || !nftForm.totalSupply || !nftForm.mintPrice}
                  >
                    {isConnected ? 'Create Collection' : 'Connect Wallet & Create'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>NFT Features</CardTitle>
                  <CardDescription>
                    What you get with your NFT collection
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">NFC-enabled physical integration</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Exclusive access to products</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Rarity and trait system</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Secondary market trading</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Creator royalties</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Community utilities</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Top Collections</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Street Art Collection</span>
                        <span className="text-green-600">125 ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Urban Fashion</span>
                        <span className="text-green-600">89 ETH</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Digital Streetwear</span>
                        <span className="text-green-600">67 ETH</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


