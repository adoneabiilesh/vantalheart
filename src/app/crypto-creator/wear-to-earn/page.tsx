'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  QrCodeIcon, 
  CurrencyDollarIcon, 
  TrophyIcon,
  ClockIcon,
  SparklesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import WearToEarn from '@/components/wear-to-earn';
import { useBlockchain } from '@/contexts/blockchain-context';

export default function WearToEarnPage() {
  // Blockchain context available if needed

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Wear-to-Earn
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Scan NFC chips in your CryptoCreator garments to earn crypto rewards. 
              The more you wear, the more you earn!
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">2.5M+</div>
                <div className="text-sm text-green-100">Tokens Earned</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">125K+</div>
                <div className="text-sm text-green-100">NFC Scans</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">15K+</div>
                <div className="text-sm text-green-100">Active Users</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-4">
                <div className="text-2xl font-bold">24h</div>
                <div className="text-sm text-green-100">Cooldown Period</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* How It Works */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">How Wear-to-Earn Works</CardTitle>
            <CardDescription className="text-center text-lg">
              Simple steps to start earning crypto by wearing your favorite garments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <QrCodeIcon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Buy NFC-Enabled Garments</h3>
                <p className="text-gray-600">
                  Purchase fashion items with embedded NFC chips from our marketplace
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClockIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">2. Wear & Scan Daily</h3>
                <p className="text-gray-600">
                  Wear your garments and scan the NFC chip once every 24 hours
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CurrencyDollarIcon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Earn Crypto Rewards</h3>
                <p className="text-gray-600">
                  Receive creator tokens and other crypto rewards directly to your wallet
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rewards System */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Reward System</CardTitle>
            <CardDescription>
              Understanding how rewards are calculated and distributed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Base Rewards</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">Hoodie Scan</span>
                    <Badge className="bg-green-100 text-green-800">2.5 CREATOR</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">T-Shirt Scan</span>
                    <Badge className="bg-blue-100 text-blue-800">1.5 CREATOR</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">Accessory Scan</span>
                    <Badge className="bg-purple-100 text-purple-800">1.0 CREATOR</Badge>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Multipliers</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">Loyalty Bonus</span>
                    <Badge className="bg-yellow-100 text-yellow-800">Up to 2x</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">Rare Items</span>
                    <Badge className="bg-red-100 text-red-800">1.5x</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">Creator Tokens</span>
                    <Badge className="bg-indigo-100 text-indigo-800">1.2x</Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wear-to-Earn Component */}
        <WearToEarn />

        {/* FAQ Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">How often can I scan my garments?</h3>
                <p className="text-gray-600">
                  You can scan each garment once every 24 hours. This cooldown period ensures fair distribution of rewards and prevents abuse.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">What tokens can I earn?</h3>
                <p className="text-gray-600">
                  You can earn various creator tokens, MONARCH tokens, and other ecosystem tokens. The specific tokens depend on the garment and creator.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Do I need to connect my wallet?</h3>
                <p className="text-gray-600">
                  Yes, you need to connect your wallet to receive rewards. The rewards are automatically transferred to your connected wallet address.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">What if my NFC chip stops working?</h3>
                <p className="text-gray-600">
                  Contact our support team if your NFC chip stops working. We&apos;ll help you get a replacement or troubleshoot the issue.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-8">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="p-8">
              <SparklesIcon className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Ready to Start Earning?</h2>
              <p className="text-gray-600 mb-6">
                Browse our collection of NFC-enabled fashion items and start earning crypto rewards today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <QrCodeIcon className="h-5 w-5 mr-2" />
                  Start Scanning
                </Button>
                <Button size="lg" variant="outline">
                  <TrophyIcon className="h-5 w-5 mr-2" />
                  View Rewards
                  <ArrowRightIcon className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
