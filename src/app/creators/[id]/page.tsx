'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useProducts } from '@/hooks/useApi';
import { ProductCard } from '@/components/product-card';
import { StarIcon, HeartIcon, ShareIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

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

export default function CreatorProfilePage() {
  const params = useParams();
  const creatorId = params.id as string;
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState('products');

  const { data: products } = useProducts(1, 50);

  // Mock creator data - in a real app, this would come from your database
  const creators: Creator[] = [
    {
      id: '1',
      name: 'Alex Rivera',
      username: '@alexrivera',
      type: 'artist',
      avatar: '/creators/alex-rivera-avatar.jpg',
      coverImage: '/creators/alex-rivera-cover.jpg',
      bio: 'Digital artist specializing in street art and urban culture. Creating unique pieces that blend traditional techniques with modern aesthetics. Based in Los Angeles, I draw inspiration from the city\'s vibrant street art scene and diverse communities.',
      followers: 125000,
      verified: true,
      totalSales: 2847,
      totalProducts: 12,
      rating: 4.9,
      joinedDate: '2023-01-15',
      socialLinks: {
        instagram: 'https://instagram.com/alexrivera',
        twitter: 'https://twitter.com/alexrivera',
        tiktok: 'https://tiktok.com/@alexrivera'
      }
    },
    {
      id: '2',
      name: 'Maya Chen',
      username: '@mayachen',
      type: 'influencer',
      avatar: '/creators/maya-chen-avatar.jpg',
      coverImage: '/creators/maya-chen-cover.jpg',
      bio: 'Fashion influencer and lifestyle content creator. Known for sustainable fashion and minimalist design. I believe in conscious consumption and creating content that inspires others to live more intentionally.',
      followers: 89000,
      verified: true,
      totalSales: 1923,
      totalProducts: 8,
      rating: 4.8,
      joinedDate: '2023-03-22',
      socialLinks: {
        instagram: 'https://instagram.com/mayachen',
        youtube: 'https://youtube.com/mayachen'
      }
    }
  ];

  const creator = creators.find(c => c.id === creatorId);

  if (!creator) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Creator Not Found</h1>
          <p className="text-gray-600 mb-8">The creator you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/creators" className="btn-primary">
            Back to Creators
          </Link>
        </div>
      </div>
    );
  }

  // Get creator's products
  const creatorProducts = products?.data?.filter(product => 
    product.category?.toLowerCase().includes(creatorId) ||
    product.name.toLowerCase().includes(creatorId.toLowerCase())
  ) || [];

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
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link 
          href="/creators" 
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          <span>Back to Creators</span>
        </Link>
      </div>

      {/* Creator Header */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-96 bg-gray-100">
          <Image
            src={creator.coverImage || '/placeholder-cover.jpg'}
            alt={creator.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Creator Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end space-x-6">
              <div className="relative">
                <Image
                  src={creator.avatar || '/placeholder-avatar.jpg'}
                  alt={creator.name}
                  width={120}
                  height={120}
                  className="rounded-full border-4 border-white"
                />
                {creator.verified && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                )}
              </div>
              <div className="text-white flex-1">
                <div className="flex items-center space-x-4 mb-2">
                  <h1 className="text-4xl font-bold">{creator.name}</h1>
                  <span className={`px-3 py-1 text-sm font-bold rounded-full ${getTypeColor(creator.type)}`}>
                    {creator.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-xl text-gray-300 mb-4">{creator.username}</p>
                <p className="text-gray-200 max-w-2xl">{creator.bio}</p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                >
                  {isFavorited ? (
                    <HeartSolidIcon className="h-6 w-6 text-red-500" />
                  ) : (
                    <HeartIcon className="h-6 w-6 text-white" />
                  )}
                </button>
                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                  <ShareIcon className="h-6 w-6 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Creator Stats */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{formatNumber(creator.followers)}</div>
              <div className="text-gray-600">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{formatNumber(creator.totalSales)}</div>
              <div className="text-gray-600">Total Sales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{creator.totalProducts}</div>
              <div className="text-gray-600">Products</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1">
                <StarIcon className="h-6 w-6 text-yellow-400 fill-current" />
                <span className="text-3xl font-bold text-gray-900">{creator.rating}</span>
              </div>
              <div className="text-gray-600">Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('products')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'products'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Products ({creatorProducts.length})
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'about'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('social')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'social'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Social Links
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {activeTab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Latest Drops</h2>
                <div className="text-sm text-gray-600">
                  {creatorProducts.length} product{creatorProducts.length !== 1 ? 's' : ''} available
                </div>
              </div>
              
              {creatorProducts.length > 0 ? (
                <div className="product-grid">
                  {creatorProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-gray-500 text-lg">No products available yet.</p>
                  <p className="text-gray-400 text-sm mt-2">Check back soon for new drops!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About {creator.name}</h2>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-6">{creator.bio}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Creator Stats</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between">
                        <span className="text-gray-600">Joined:</span>
                        <span>{new Date(creator.joinedDate).toLocaleDateString()}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <span className="capitalize">{creator.type}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Verified:</span>
                        <span>{creator.verified ? 'Yes' : 'No'}</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Sales Progress</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Sales</span>
                        <span className="font-semibold">{formatNumber(creator.totalSales)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((creator.totalSales / 5000) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500">Progress towards 5K sales milestone</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Connect with {creator.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(creator.socialLinks).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-600">
                        {platform.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 capitalize">{platform}</div>
                      <div className="text-sm text-gray-600">{url}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
