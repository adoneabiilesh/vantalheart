'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function CollectionsPage() {
  const collections = [
    {
      name: 'BACK IN BUSINESS',
      description: 'Essential pieces for the modern professional',
      image: '/collections/back-in-business.jpg',
      href: '/collections/back-in-business',
      productCount: 12
    },
    {
      name: 'FALL 25',
      description: 'Latest drops for the fall season',
      image: '/collections/fall-25.jpg',
      href: '/collections/fall-25',
      productCount: 8
    },
    {
      name: 'COLD X BICYCLE',
      description: 'Collaboration with bicycle culture',
      image: '/collections/cold-x-bicycle.jpg',
      href: '/collections/cold-x-bicycle',
      productCount: 6
    },
    {
      name: 'TUNING',
      description: 'Performance-focused streetwear',
      image: '/collections/tuning.jpg',
      href: '/collections/tuning',
      productCount: 15
    },
    {
      name: 'SEX & CALORIES',
      description: 'Bold and provocative designs',
      image: '/collections/sex-calories.jpg',
      href: '/collections/sex-calories',
      productCount: 10
    },
    {
      name: 'ESSENTIALS',
      description: 'Core pieces for everyday wear',
      image: '/collections/essentials.jpg',
      href: '/collections/essentials',
      productCount: 20
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-6xl font-bold font-secondary tracking-wider">COLLECTIONS</h1>
          <p className="text-gray-300 mt-4 text-xl">Discover our curated collections</p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link key={collection.name} href={collection.href} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                <Image
                  src={collection.image || '/placeholder-collection.jpg'}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <h3 className="text-white text-xl font-semibold mb-2">{collection.name}</h3>
                  <p className="text-gray-200 text-sm mb-2">{collection.description}</p>
                  <p className="text-gray-300 text-xs">{collection.productCount} products</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

