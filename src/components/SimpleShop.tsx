// Simple shop component using direct Supabase
'use client'

import { useFeaturedProducts, useSearch } from '@/hooks/useApi'
import { useState } from 'react'
import Image from 'next/image'

export function SimpleShop() {
  const { data: products, loading, error } = useFeaturedProducts()
  const { search, loading: searchLoading } = useSearch()
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = async () => {
    if (!searchTerm.trim()) return
    
    try {
      const results = await search(searchTerm)
      setSearchResults(results.data)
    } catch (error) {
      console.error('Search failed:', error)
    }
  }

  if (loading) return <div className="p-4">Loading products...</div>
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Simple Shop</h1>
      
      {/* Search */}
      <div className="mb-8">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="flex-1 px-3 py-2 border rounded"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={searchLoading}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {searchLoading ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Search Results ({searchResults.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Featured Products */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

// Simple product card component
function ProductCard({ product }: { product: any }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
      <Image 
        src={product.image || '/placeholder.jpg'} 
        alt={product.name}
        width={300}
        height={128}
        className="w-full h-32 object-cover rounded mb-2"
      />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
      <p className="text-xl font-bold text-green-600">${product.price}</p>
    </div>
  )
}
