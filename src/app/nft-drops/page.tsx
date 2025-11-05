'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ImageUpload } from '@/components/image-upload';
import { useState } from 'react';

export default function NFTDropsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dropName, setDropName] = useState('');
  const [dropDescription, setDropDescription] = useState('');
  const [mintPrice, setMintPrice] = useState('');
  const [maxSupply, setMaxSupply] = useState('');
  const [dropImages, setDropImages] = useState<string[]>([]);

  // Mock data for now
  const stats = {
    totalDrops: 3,
    totalMints: 156,
    totalRevenue: 2340.00,
    activeDrops: 2
  };

  const recentDrops = [
    {
      id: '1',
      name: 'Sample NFT Drop 1',
      description: 'A collection of unique digital art pieces',
      mintPrice: '0.5',
      maxSupply: 100,
      currentSupply: 45,
      images: ['https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=NFT+Drop'],
      status: 'active',
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Sample NFT Drop 2',
      description: 'Exclusive creator merchandise NFTs',
      mintPrice: '1.0',
      maxSupply: 50,
      currentSupply: 50,
      images: ['https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=NFT+Drop'],
      status: 'sold-out',
      createdAt: new Date('2024-01-10')
    }
  ];

  const handleCreateDrop = () => {
    // Mock NFT drop creation
    console.log('Creating NFT drop:', {
      name: dropName,
      description: dropDescription,
      mintPrice: mintPrice,
      maxSupply: maxSupply,
      images: dropImages
    });
    
    // Reset form
    setDropName('');
    setDropDescription('');
    setMintPrice('');
    setMaxSupply('');
    setDropImages([]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">NFT Drops</h1>
          <Button onClick={() => setActiveTab('create')}>
            Create New Drop
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </Button>
          <Button
            variant={activeTab === 'drops' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('drops')}
          >
            All Drops
          </Button>
          <Button
            variant={activeTab === 'create' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('create')}
          >
            Create
          </Button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Drops</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalDrops}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Mints</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalMints}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${stats.totalRevenue}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Drops</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.activeDrops}</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Drops */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Drops</CardTitle>
                <CardDescription>Your latest NFT drop campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentDrops.map((drop) => (
                    <div key={drop.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                          <span className="text-sm">NFT</span>
                        </div>
                        <div>
                          <p className="font-medium">{drop.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {drop.currentSupply}/{drop.maxSupply} minted • {drop.mintPrice} SOL
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          drop.status === 'active' ? 'bg-green-100 text-green-800' : 
                          drop.status === 'sold-out' ? 'bg-red-100 text-red-800' : 
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {drop.status}
                        </span>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Drops Tab */}
        {activeTab === 'drops' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All NFT Drops</CardTitle>
                <CardDescription>Manage your NFT drop campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentDrops.map((drop) => (
                    <div key={drop.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                          <span className="text-sm">NFT</span>
                        </div>
                        <div>
                          <p className="font-medium">{drop.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {drop.currentSupply}/{drop.maxSupply} minted • {drop.mintPrice} SOL
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          drop.status === 'active' ? 'bg-green-100 text-green-800' : 
                          drop.status === 'sold-out' ? 'bg-red-100 text-red-800' : 
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {drop.status}
                        </span>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Create Tab */}
        {activeTab === 'create' && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Create New NFT Drop</CardTitle>
                <CardDescription>Launch a new NFT collection drop</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Drop Name</Label>
                  <Input
                    id="name"
                    value={dropName}
                    onChange={(e) => setDropName(e.target.value)}
                    placeholder="Enter drop name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={dropDescription}
                    onChange={(e) => setDropDescription(e.target.value)}
                    placeholder="Enter drop description"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mintPrice">Mint Price (SOL)</Label>
                    <Input
                      id="mintPrice"
                      type="number"
                      step="0.01"
                      value={mintPrice}
                      onChange={(e) => setMintPrice(e.target.value)}
                      placeholder="0.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxSupply">Max Supply</Label>
                    <Input
                      id="maxSupply"
                      type="number"
                      value={maxSupply}
                      onChange={(e) => setMaxSupply(e.target.value)}
                      placeholder="100"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Drop Images</Label>
                  <ImageUpload
                    onImagesChange={setDropImages}
                    existingImages={dropImages}
                    maxImages={5}
                    folder="nft-drops"
                  />
                </div>

                <Button onClick={handleCreateDrop} className="w-full">
                  Create NFT Drop
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}