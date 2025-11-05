'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  HeartIcon,
  ShoppingCartIcon,
  EyeIcon,
  CurrencyDollarIcon,
  ClockIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { useBlockchain } from '@/contexts/blockchain-context';
import { trpc } from '@/lib/trpc';

// Types
interface NFT {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  priceFormatted: string;
  creator: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  collection: {
    name: string;
    floorPrice: number;
    volume: number;
  };
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  nfcEnabled: boolean;
  lastSale?: {
    price: number;
    date: string;
  };
  views: number;
  likes: number;
  isLiked: boolean;
  isOwned: boolean;
}

interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  floorPrice: number;
  volume: number;
  items: number;
  owners: number;
  verified: boolean;
  creator: string;
}

// Real data via tRPC

const rarityColors = {
  Common: 'bg-gray-100 text-gray-800',
  Rare: 'bg-blue-100 text-blue-800',
  Epic: 'bg-purple-100 text-purple-800',
  Legendary: 'bg-yellow-100 text-yellow-800',
};

export default function NFTMarketplace() {
  const { isConnected, address } = useBlockchain();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);

  // Real data via tRPC
  const { data: collectionsData, isLoading: collectionsLoading } = trpc.nfts.getCollections.useQuery({ page: 1, limit: 10 });
  const { data: nftsData, isLoading: nftsLoading } = trpc.nfts.getAllNFTs.useQuery({
    page: 1,
    limit: 24,
    collectionId: selectedCollection === 'all' ? undefined : selectedCollection,
    search: searchTerm || undefined,
    sortBy: sortBy as any,
  });

  // Transform data for display
  const collections: Collection[] = useMemo(() => {
    return (collectionsData?.data || []).map((col: any) => ({
      id: col.id,
      name: col.name,
      description: col.description || '',
      image: col.image || '/api/placeholder/300/200',
      floorPrice: col.floor_price || 0,
      volume: col.volume || 0,
      items: col.items || 0,
      owners: col.owners || 0,
      verified: col.verified || false,
      creator: col.creator?.name || 'Unknown',
    }));
  }, [collectionsData]);

  const nfts: NFT[] = useMemo(() => {
    return (nftsData?.data || []).map((nft: any) => ({
      id: nft.id,
      name: nft.name,
      description: nft.description || '',
      image: nft.image || '/api/placeholder/300/300',
      price: nft.price || 0,
      priceFormatted: nft.price_formatted || `${nft.price || 0} ETH`,
      creator: {
        name: nft.creator?.name || 'Unknown',
        avatar: nft.creator?.avatar || '/api/placeholder/40/40',
        verified: nft.creator?.verified || false,
      },
      collection: {
        name: nft.collection?.name || 'Unknown Collection',
        floorPrice: nft.collection?.floor_price || 0,
        volume: nft.collection?.volume || 0,
      },
      rarity: nft.rarity || 'Common',
      nfcEnabled: nft.nfc_enabled || false,
      lastSale: nft.last_sale_price ? {
        price: nft.last_sale_price,
        date: nft.last_sale_date ? new Date(nft.last_sale_date).toLocaleDateString() : 'Unknown',
      } : undefined,
      views: nft.views || 0,
      likes: nft.likes || 0,
      isLiked: false, // This would need to be tracked per user
      isOwned: nft.is_owned || false,
    }));
  }, [nftsData]);

  // NFTs are already filtered and sorted by the tRPC query
  const filteredNFTs = nfts;

  const toggleLikeMutation = trpc.nfts.toggleLike.useMutation();

  const handleLike = async (nftId: string) => {
    try {
      await toggleLikeMutation.mutateAsync(nftId);
      // Refetch NFTs to get updated like counts
      // This would need to be implemented with proper cache invalidation
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  const handleBuy = async (nft: NFT) => {
    if (!isConnected) return;
    
    try {
      // TODO: Implement actual purchase logic
      console.log(`Buying NFT: ${nft.name} for ${nft.priceFormatted}`);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error('Purchase failed:', error);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Fashion NFT Marketplace</h2>
          <p className="text-gray-600">Discover and trade exclusive NFC-enabled fashion collectibles</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center">
            <CurrencyDollarIcon className="h-4 w-4 mr-1" />
            Floor: 0.3 ETH
          </Badge>
          <Badge variant="outline" className="flex items-center">
            <ClockIcon className="h-4 w-4 mr-1" />
            24h Vol: $45.2K
          </Badge>
        </div>
      </div>

      {/* Collections */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Featured Collections</h3>
        {collectionsLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading collections...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {collections.map((collection) => (
            <Card key={collection.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {collection.verified && (
                    <Badge className="absolute top-2 right-2">Verified</Badge>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{collection.name}</h4>
                    <span className="text-sm text-gray-600">by {collection.creator}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{collection.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500">Floor</p>
                      <p className="font-semibold">{collection.floorPrice} ETH</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Volume</p>
                      <p className="font-semibold">{formatCurrency(collection.volume)}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Items</p>
                      <p className="font-semibold">{collection.items}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search NFTs, creators, collections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCollection} onValueChange={setSelectedCollection}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All Collections" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Collections</SelectItem>
            {collections.map(collection => (
              <SelectItem key={collection.id} value={collection.name}>
                {collection.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="recent">Recently Listed</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* NFT Grid */}
      {nftsLoading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading NFTs...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNFTs.map((nft) => (
          <Card key={nft.id} className="hover:shadow-lg transition-shadow group">
            <CardContent className="p-0">
              <div className="relative">
                <img 
                  src={nft.image} 
                  alt={nft.name}
                  className="w-full h-64 object-cover rounded-t-lg group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-2 left-2">
                  <Badge className={rarityColors[nft.rarity]}>
                    {nft.rarity}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2 flex space-x-1">
                  {nft.nfcEnabled && (
                    <Badge variant="outline" className="bg-green-100 text-green-800">
                      NFC
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleLike(nft.id)}
                  >
                    <HeartIcon className={`h-4 w-4 ${nft.isLiked ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                  </Button>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="bg-black bg-opacity-50 rounded-lg p-2 text-white">
                    <p className="font-semibold">{nft.priceFormatted}</p>
                    {nft.lastSale && (
                      <p className="text-xs opacity-75">Last sale: {nft.lastSale.price} ETH</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold truncate">{nft.name}</h4>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <EyeIcon className="h-4 w-4" />
                    <span>{nft.views}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-3">
                  <img 
                    src={nft.creator.avatar} 
                    alt={nft.creator.name}
                    className="h-6 w-6 rounded-full"
                  />
                  <span className="text-sm text-gray-600">{nft.creator.name}</span>
                  {nft.creator.verified && (
                    <Badge variant="outline" className="text-xs">Verified</Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    <p>{nft.collection.name}</p>
                    <p>Floor: {nft.collection.floorPrice} ETH</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedNFT(nft)}
                    >
                      View
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleBuy(nft)}
                      disabled={!isConnected || nft.isOwned}
                    >
                      {nft.isOwned ? 'Owned' : 'Buy'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        </div>
      )}

      {/* NFT Detail Modal */}
      {selectedNFT && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{selectedNFT.name}</CardTitle>
                  <CardDescription>by {selectedNFT.creator.name}</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedNFT(null)}
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <img 
                src={selectedNFT.image} 
                alt={selectedNFT.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Price</p>
                  <p className="text-xl font-semibold">{selectedNFT.priceFormatted}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rarity</p>
                  <Badge className={rarityColors[selectedNFT.rarity]}>
                    {selectedNFT.rarity}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Description</p>
                <p>{selectedNFT.description}</p>
              </div>
              <div className="flex space-x-2">
                <Button className="flex-1" onClick={() => handleBuy(selectedNFT)}>
                  Buy Now
                </Button>
                <Button variant="outline" className="flex-1">
                  Make Offer
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

