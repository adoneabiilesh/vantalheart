'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  QrCodeIcon, 
  CurrencyDollarIcon, 
  ClockIcon, 
  TrophyIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { scanNFCForReward, getUserWearToEarnHistory, WearToEarnReward } from '@/lib/nfc';
import { useBlockchain } from '@/contexts/blockchain-context';

interface WearToEarnProps {
  className?: string;
}

export function WearToEarn({ className = '' }: WearToEarnProps) {
  const { isConnected, address } = useBlockchain();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<WearToEarnReward | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [earnHistory, setEarnHistory] = useState<WearToEarnReward[]>([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    if (address && isConnected) {
      loadEarnHistory();
    }
  }, [address, isConnected]);

  const loadEarnHistory = async () => {
    if (!address) return;
    
    try {
      const history = await getUserWearToEarnHistory(address);
      setEarnHistory(history);
      
      const total = history.reduce((sum, reward) => sum + reward.amount, 0);
      setTotalEarnings(total);
    } catch (error) {
      console.error('Error loading earn history:', error);
    }
  };

  const handleNFCScan = async () => {
    if (!address) {
      setError('Please connect your wallet first');
      return;
    }

    setIsScanning(true);
    setError(null);
    setScanResult(null);

    try {
      // In a real implementation, this would trigger NFC scanning
      // For now, we'll simulate scanning with a mock chip ID
      const mockChipId = 'nfc_creator_1_1234567890_abc123';
      
      const reward = await scanNFCForReward(mockChipId, address);
      
      if (reward) {
        setScanResult(reward);
        // Reload history to show the new reward
        await loadEarnHistory();
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to scan NFC chip');
    } finally {
      setIsScanning(false);
    }
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatAmount = (amount: number) => {
    return amount.toFixed(2);
  };

  if (!isConnected) {
    return (
      <Card className={className}>
        <CardContent className="p-6 text-center">
          <QrCodeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Wallet to Start Earning</h3>
          <p className="text-gray-600 mb-4">
            Connect your wallet to scan NFC chips and earn crypto rewards
          </p>
          <Button onClick={() => {
            if (typeof window !== 'undefined') {
              window.location.href = '/crypto-creator/wallet';
            }
          }}>
            Connect Wallet
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Scan NFC Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCodeIcon className="h-5 w-5" />
            <span>Scan NFC to Earn</span>
          </CardTitle>
          <CardDescription>
            Scan the NFC chip in your CryptoCreator garment to earn crypto rewards
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
              <span className="text-red-700">{error}</span>
            </div>
          )}

          {scanResult && (
            <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-green-700 font-medium">
                  Successfully earned {formatAmount(scanResult.amount)} {scanResult.tokenSymbol} tokens!
                </p>
                <p className="text-green-600 text-sm">
                  Transaction: {scanResult.transactionHash || 'Pending...'}
                </p>
              </div>
            </div>
          )}

          <Button
            onClick={handleNFCScan}
            disabled={isScanning}
            className="w-full"
            size="lg"
          >
            {isScanning ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Scanning NFC...
              </>
            ) : (
              <>
                <QrCodeIcon className="h-4 w-4 mr-2" />
                Scan NFC Chip
              </>
            )}
          </Button>

          <div className="text-center text-sm text-gray-500">
            <p>Hold your phone near the NFC chip in your garment</p>
            <p>You can scan once every 24 hours per garment</p>
          </div>
        </CardContent>
      </Card>

      {/* Earnings Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <CurrencyDollarIcon className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {formatAmount(totalEarnings)}
            </div>
            <div className="text-sm text-gray-600">Total Earned</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <TrophyIcon className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {earnHistory.length}
            </div>
            <div className="text-sm text-gray-600">Total Scans</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <ClockIcon className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {earnHistory.length > 0 ? formatDate(earnHistory[0].timestamp) : 'Never'}
            </div>
            <div className="text-sm text-gray-600">Last Scan</div>
          </CardContent>
        </Card>
      </div>

      {/* Earnings History */}
      <Card>
        <CardHeader>
          <CardTitle>Earnings History</CardTitle>
          <CardDescription>
            Your wear-to-earn rewards from scanning NFC chips
          </CardDescription>
        </CardHeader>
        <CardContent>
          {earnHistory.length === 0 ? (
            <div className="text-center py-8">
              <QrCodeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No earnings yet</h3>
              <p className="text-gray-600">
                Start scanning NFC chips in your CryptoCreator garments to earn rewards
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {earnHistory.map((reward, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CurrencyDollarIcon className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">
                        +{formatAmount(reward.amount)} {reward.tokenSymbol}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(reward.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      {reward.productId}
                    </Badge>
                    {reward.transactionHash && (
                      <div className="text-xs text-gray-500 mt-1">
                        {reward.transactionHash.slice(0, 8)}...
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default WearToEarn;
