'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from '@/hooks/useApi';
import { ProductCard } from '@/components/product-card';

export default function ClothingPage() {
  const { data: products, loading, error } = useProducts(1, 24);

  const categories = [
    { name: 'HOODIES', href: '/clothing/hoodies', image: '/categories/hoodies.jpg' },
    { name: 'KNITWEAR', href: '/clothing/knitwear', image: '/categories/knitwear.jpg' },
    { name: 'PANTS', href: '/clothing/pants', image: '/categories/pants.jpg' },
    { name: 'ZIPS', href: '/clothing/zips', image: '/categories/zips.jpg' },
    { name: 'TEES', href: '/clothing/tees', image: '/categories/tees.jpg' },
    { name: 'SHIRTS', href: '/clothing/shirts', image: '/categories/shirts.jpg' },
    { name: 'CREWNECKS', href: '/clothing/crewnecks', image: '/categories/crewnecks.jpg' },
    { name: 'OUTERWEAR', href: '/clothing/outerwear', image: '/categories/outerwear.jpg' },
    { name: 'LONGSLEEVE', href: '/clothing/longsleeve', image: '/categories/longsleeve.jpg' },
    { name: 'POLOS', href: '/clothing/polos', image: '/categories/polos.jpg' },
    { name: 'SWEATPANTS', href: '/clothing/sweatpants', image: '/categories/sweatpants.jpg' },
    { name: 'SHORTS', href: '/clothing/shorts', image: '/categories/shorts.jpg' },
    { name: 'CAMO', href: '/clothing/camo', image: '/categories/camo.jpg' },
    { name: 'WOMAN', href: '/clothing/woman', image: '/categories/woman.jpg' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-6xl font-bold font-secondary tracking-wider">CLOTHING</h1>
          <p className="text-gray-300 mt-4 text-xl">Discover our complete clothing collection</p>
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

      {/* Featured Products */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-secondary">FEATURED CLOTHING</h2>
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
          
          {products?.data && (
            <div className="product-grid">
              {products.data.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

