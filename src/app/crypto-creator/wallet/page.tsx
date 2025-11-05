'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeftIcon, CurrencyDollarIcon, ChartBarIcon, ClockIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useBlockchain } from '@/contexts/blockchain-context';

export default function WalletPage() {
  const { isConnected, address, tokenBalances, totalPortfolioValue, connectWallet, disconnectWallet } = useBlockchain();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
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
                <h1 className="text-3xl font-bold text-gray-900">Your Wallet</h1>
                <p className="text-gray-600">Manage your crypto assets and transaction history</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <Button onClick={disconnectWallet} variant="outline">
                  Disconnect
                </Button>
              ) : (
                <Button onClick={connectWallet}>
                  Connect Wallet
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isConnected ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CurrencyDollarIcon className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect Your Wallet</h3>
              <p className="text-gray-600 text-center mb-6">
                Connect your wallet to view your portfolio and manage your crypto assets
              </p>
              <Button onClick={connectWallet} size="lg">
                Connect Wallet
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Portfolio Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ChartBarIcon className="h-6 w-6 mr-2" />
                  Portfolio Overview
                </CardTitle>
                <CardDescription>
                  Your total crypto portfolio value and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {formatCurrency(totalPortfolioValue)}
                    </div>
                    <div className="text-sm text-gray-600">Total Portfolio Value</div>
                    <div className="flex items-center justify-center mt-2">
                      <span className="text-green-600 text-sm font-medium">+$127.34 (4.7%)</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {tokenBalances.length}
                    </div>
                    <div className="text-sm text-gray-600">Tokens Held</div>
                    <div className="flex items-center justify-center mt-2">
                      <Badge variant="outline">Active</Badge>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'N/A'}
                    </div>
                    <div className="text-sm text-gray-600">Wallet Address</div>
                    <div className="flex items-center justify-center mt-2">
                      <Badge variant="outline">Polygon zkEVM</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Token Balances */}
            <Card>
              <CardHeader>
                <CardTitle>Token Balances</CardTitle>
                <CardDescription>
                  Your current token holdings and their values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tokenBalances.map((token) => (
                    <div key={token.symbol} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-lg">
                            {token.symbol.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{token.symbol}</div>
                          <div className="text-sm text-gray-600">{token.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{token.balanceFormatted}</div>
                        {token.usdValue && (
                          <div className="text-sm text-gray-600">
                            {formatCurrency(token.usdValue)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transaction History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  Your latest blockchain transactions and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">+</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">NFC Scan Reward</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          2 minutes ago
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">+2.5 MONARCH</div>
                      <div className="text-sm text-gray-600">$1.13</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold">S</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Staking Reward</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          1 hour ago
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-blue-600">+12.5 MONARCH</div>
                      <div className="text-sm text-gray-600">$5.63</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600 font-bold">N</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">NFT Purchase</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          3 hours ago
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-purple-600">Graffiti King #001</div>
                      <div className="text-sm text-gray-600">0.8 ETH</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600 font-bold">T</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Token Transfer</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          1 day ago
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-orange-600">50 CREATOR</div>
                      <div className="text-sm text-gray-600">$62.50</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}


