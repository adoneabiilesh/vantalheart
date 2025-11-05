'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from '@/hooks/useApi';
import { ProductCard } from '@/components/product-card';

export default function AccessoriesPage() {
  const { data: products, loading, error } = useProducts(1, 24);

  const categories = [
    { name: 'BELTS', href: '/accessories/belts', image: '/categories/belts.jpg' },
    { name: 'JEWELRY', href: '/accessories/jewelry', image: '/categories/jewelry.jpg' },
    { name: 'CAPS', href: '/accessories/caps', image: '/categories/caps.jpg' },
    { name: 'BEANIES', href: '/accessories/beanies', image: '/categories/beanies.jpg' },
    { name: 'UNDERWEAR', href: '/accessories/underwear', image: '/categories/underwear.jpg' },
    { name: 'SOCKS', href: '/accessories/socks', image: '/categories/socks.jpg' },
    { name: 'KEYCHAINS', href: '/accessories/keychains', image: '/categories/keychains.jpg' },
    { name: 'SWIMWEAR', href: '/accessories/swimwear', image: '/categories/swimwear.jpg' }
  ];

  const accessories = products?.data?.filter(product => 
    product.category?.toLowerCase().includes('accessory') || 
    product.category?.toLowerCase().includes('belt') ||
    product.category?.toLowerCase().includes('jewelry') ||
    product.category?.toLowerCase().includes('cap') ||
    product.category?.toLowerCase().includes('beanie')
  ) || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-6xl font-bold font-secondary tracking-wider">ACCESSORIES</h1>
          <p className="text-gray-300 mt-4 text-xl">Complete your look with our accessories</p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold font-secondary mb-8">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <Image
                  src={category.image || '/placeholder-category.jpg'}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <h3 className="text-center mt-4 text-sm font-medium">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Accessories */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-secondary">FEATURED ACCESSORIES</h2>
            <Link href="/shop" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              VIEW ALL →
            </Link>
          </div>
          
          {loading && (
            <div className="product-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="loading-skeleton h-80"></div>
              ))}
            </div>
          )}
          
          {error && (
            <div className="text-center py-12">
              <p className="text-red-500">Error loading products: {error}</p>
            </div>
          )}
          
          {accessories.length > 0 ? (
            <div className="product-grid">
              {accessories.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No accessories found at the moment.</p>
              <p className="text-gray-400 text-sm mt-2">Check back soon for new arrivals!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

