'use client';

import { useState } from 'react';
import { useProducts, useSearch, usePagination } from '@/hooks/useApi';
import { ProductCard } from '@/components/product-card';
import { ChevronLeftIcon, ChevronRightIcon, FunnelIcon } from '@heroicons/react/24/outline';

export default function TeesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const { page, limit, nextPage, prevPage, goToPage } = usePagination(1, 24);
  
  // Get all products from Supabase
  const { data: allProducts, loading, error } = useProducts(page, limit);
  const { search, loading: searchLoading } = useSearch();

  // Handle search
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    
    setIsSearching(true);
    try {
      const results = await search(searchTerm, page, limit);
      setSearchResults(results.data);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  // Filter products for tees
  const teeProducts = (allProducts?.data || []).filter(product => 
    product.category?.toLowerCase().includes('tee') || 
    product.category?.toLowerCase().includes('t-shirt') ||
    product.category?.toLowerCase().includes('tshirt')
  );

  // Use search results if searching, otherwise use tee products
  const products = isSearching ? searchResults : teeProducts;
  const totalPages = isSearching ? 1 : (allProducts?.totalPages || 1);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return parseFloat(a.price) - parseFloat(b.price);
      case 'price-high':
        return parseFloat(b.price) - parseFloat(a.price);
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      default:
        return 0;
    }
  });

  if (loading) return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="product-grid">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="loading-skeleton h-80"></div>
          ))}
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 text-lg">Error loading products: {error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="cold-culture-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-6xl font-bold font-secondary tracking-wider">TEES</h1>
              <p className="text-gray-300 mt-4 text-xl">
                {sortedProducts.length} tee{sortedProducts.length !== 1 ? 's' : ''} found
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
                  placeholder="Search tees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full px-4 py-3 border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent rounded-lg text-sm font-medium"
                />
                <button 
                  onClick={handleSearch} 
                  disabled={searchLoading}
                  className="w-full bg-black text-white py-3 px-4 text-sm font-bold tracking-wide hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 rounded-lg"
                >
                  {searchLoading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>

            {/* Sort Filter */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-900">Sort By</h3>
              <div className="space-y-2">
                {[
                  { value: 'newest', label: 'Newest First' },
                  { value: 'oldest', label: 'Oldest First' },
                  { value: 'price-low', label: 'Price: Low to High' },
                  { value: 'price-high', label: 'Price: High to Low' }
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

          {/* Products Grid */}
          <div className="flex-1">
            {sortedProducts.length > 0 ? (
              <>
                <div className="product-grid">
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2 mt-12">
                    <button
                      onClick={prevPage}
                      disabled={page === 1}
                      className="p-2 border border-gray-300 hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeftIcon className="h-4 w-4" />
                    </button>
                    
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => goToPage(i + 1)}
                        className={`px-3 py-2 text-sm font-medium ${
                          page === i + 1
                            ? 'bg-black text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    
                    <button
                      onClick={nextPage}
                      disabled={page === totalPages}
                      className="p-2 border border-gray-300 hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No tees found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setIsSearching(false);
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
    </div>
  );
}