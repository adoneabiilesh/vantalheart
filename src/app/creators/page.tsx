'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useProducts } from '@/hooks/useApi';
import { trpc } from '@/lib/trpc';
import { ProductCard } from '@/components/product-card';
import { FunnelIcon, StarIcon } from '@heroicons/react/24/outline';

interface Creator {
  id: string;
  name: string;
  username: string;
  type: 'artist' | 'influencer' | 'designer' | 'musician';
  avatar: string;
  coverImage: string;
  bio: string;
  followers: number;
  verified: boolean;
  totalSales: number;
  totalProducts: number;
  rating: number;
  joinedDate: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    tiktok?: string;
    youtube?: string;
  };
}

export default function CreatorsPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'all';
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);

  const { data: products } = useProducts(1, 50);

  // Real creators via tRPC
  const { data: creatorsResponse, isLoading: creatorsLoading } = trpc.users.getCreators.useQuery({ page: 1, limit: 24 });
  const creators: Creator[] = useMemo(() => {
    const rows = creatorsResponse?.data ?? [] as any[];
    return rows.map((u: any) => ({
      id: u.id,
      name: u.name || u.username || u.email || 'Creator',
      username: u.username ? `@${u.username}` : '@creator',
      type: 'artist',
      avatar: u.avatar || '/placeholder-avatar.jpg',
      coverImage: '/placeholder-cover.jpg',
      bio: u.bio || '',
      followers: 0,
      verified: !!u.verified,
      totalSales: 0,
      totalProducts: 0,
      rating: 0,
      joinedDate: u.created_at || new Date().toISOString(),
      socialLinks: {},
    }));
  }, [creatorsResponse]);

  // Filter creators based on type and search
  const filteredCreators = creators.filter(creator => {
    const matchesType = type === 'all' || creator.type === type;
    const matchesSearch = searchTerm === '' || 
      creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      creator.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      creator.bio.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Sort creators
  const sortedCreators = [...filteredCreators].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.followers - a.followers;
      case 'sales':
        return b.totalSales - a.totalSales;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime();
      case 'oldest':
        return new Date(a.joinedDate).getTime() - new Date(b.joinedDate).getTime();
      default:
        return 0;
    }
  });

  // Get creator's products
  const getCreatorProducts = (creatorId: string) => {
    return products?.data?.filter(product => 
      product.category?.toLowerCase().includes(creatorId) ||
      product.name.toLowerCase().includes(creatorId.toLowerCase())
    ) || [];
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'artist': return 'bg-purple-100 text-purple-800';
      case 'influencer': return 'bg-pink-100 text-pink-800';
      case 'designer': return 'bg-blue-100 text-blue-800';
      case 'musician': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-6xl font-bold font-secondary tracking-wider">CREATORS</h1>
              <p className="text-gray-300 mt-4 text-xl">
                Discover talented artists, influencers, and creators
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-6 py-3 border border-white/30 hover:border-white transition-all duration-300 rounded-lg"
            >
              <FunnelIcon className="h-5 w-5" />
              <span className="font-medium">Filters</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-72 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            {/* Search */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-900">Search</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Search creators..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent rounded-lg text-sm font-medium"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-900">Type</h3>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Creators' },
                  { value: 'artists', label: 'Artists' },
                  { value: 'influencers', label: 'Influencers' },
                  { value: 'designers', label: 'Designers' },
                  { value: 'musicians', label: 'Musicians' }
                ].map((option) => (
                  <Link
                    key={option.value}
                    href={`/creators${option.value !== 'all' ? `?type=${option.value}` : ''}`}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg ${
                      type === option.value
                        ? 'bg-black text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-200 hover:text-black'
                    }`}
                  >
                    {option.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sort Filter */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-900">Sort By</h3>
              <div className="space-y-2">
                {[
                  { value: 'popular', label: 'Most Popular' },
                  { value: 'sales', label: 'Most Sales' },
                  { value: 'rating', label: 'Highest Rated' },
                  { value: 'newest', label: 'Newest' },
                  { value: 'oldest', label: 'Oldest' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg ${
                      sortBy === option.value
                        ? 'bg-black text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-200 hover:text-black'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Creators Grid */}
          <div className="flex-1">
            {creatorsLoading ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">Loading creators…</p>
              </div>
            ) : sortedCreators.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedCreators.map((creator) => (
                  <div
                    key={creator.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                    onClick={() => setSelectedCreator(creator)}
                  >
                    {/* Cover Image */}
                    <div className="relative h-48 bg-gray-100">
                      <Image
                        src={creator.coverImage || '/placeholder-cover.jpg'}
                        alt={creator.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${getTypeColor(creator.type)}`}>
                          {creator.type.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Creator Info */}
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="relative">
                          <Image
                            src={creator.avatar || '/placeholder-avatar.jpg'}
                            alt={creator.name}
                            width={48}
                            height={48}
                            className="rounded-full"
                          />
                          {creator.verified && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">{creator.name}</h3>
                          <p className="text-gray-600 text-sm">{creator.username}</p>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{creator.bio}</p>

                      {/* Stats */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Followers</span>
                          <span className="font-bold">{formatNumber(creator.followers)}</span>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Total Sales</span>
                          <span className="font-bold text-green-600">{formatNumber(creator.totalSales)}</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Products</span>
                          <span className="font-bold">{creator.totalProducts}</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Rating</span>
                          <div className="flex items-center space-x-1">
                            <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="font-bold">{creator.rating}</span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>Sales Progress</span>
                          <span>{creator.totalSales} sold</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min((creator.totalSales / 5000) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No creators found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                  }}
                  className="mt-4 text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Creator Modal */}
      {selectedCreator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Cover Image */}
              <div className="relative h-64 bg-gray-100">
                <Image
                  src={selectedCreator.coverImage || '/placeholder-cover.jpg'}
                  alt={selectedCreator.name}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedCreator(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src={selectedCreator.avatar || '/placeholder-avatar.jpg'}
                    alt={selectedCreator.name}
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">{selectedCreator.name}</h2>
                    <p className="text-gray-600">{selectedCreator.username}</p>
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${getTypeColor(selectedCreator.type)}`}>
                      {selectedCreator.type.toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{selectedCreator.bio}</p>

                {/* Creator's Products */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Latest Drops</h3>
                  {getCreatorProducts(selectedCreator.id).length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {getCreatorProducts(selectedCreator.id).slice(0, 8).map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No products available yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
