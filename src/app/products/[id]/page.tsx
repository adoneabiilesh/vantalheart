'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useProduct } from '@/hooks/useApi';
import { HeartIcon, ShareIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const { data: product, loading, error } = useProduct(productId);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="loading-skeleton h-96"></div>
              <div className="flex space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="loading-skeleton h-20 w-20"></div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="loading-skeleton h-8 w-3/4"></div>
              <div className="loading-skeleton h-4 w-1/2"></div>
              <div className="loading-skeleton h-6 w-1/4"></div>
              <div className="loading-skeleton h-12 w-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <a href="/shop" className="btn-primary">
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }

  const images = [
    product.image,
    product.image, // In a real app, you'd have multiple images
    product.image,
    product.image
  ];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Add to cart logic here
    console.log(`Added ${product.name} size ${selectedSize} quantity ${quantity} to cart`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <div className="space-y-6">
            <div className="aspect-square relative overflow-hidden bg-gray-50 rounded-lg shadow-2xl">
              <Image
                src={images[selectedImage] || '/placeholder.jpg'}
                alt={product.name}
                fill
                className="object-cover transition-all duration-500 hover:scale-105"
              />
            </div>
            <div className="flex space-x-3">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-24 h-24 relative overflow-hidden border-2 rounded-lg transition-all duration-300 ${
                    selectedImage === index ? 'border-black shadow-lg' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <Image
                    src={image || '/placeholder.jpg'}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold font-secondary text-gray-900 mb-4 tracking-wide">{product.name}</h1>
              <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center space-x-6">
              <span className="text-4xl font-bold text-gray-900">€{product.price}</span>
              {product.salePrice && (
                <span className="text-2xl text-gray-500 line-through">€{product.salePrice}</span>
              )}
            </div>

            {/* Size Selector */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">SIZE</h3>
              <div className="grid grid-cols-6 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 text-sm font-bold border-2 transition-all duration-300 rounded-lg ${
                      selectedSize === size 
                        ? 'border-black bg-black text-white shadow-lg' 
                        : 'border-gray-300 hover:border-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">QUANTITY</h3>
              <div className="flex items-center space-x-4 w-32">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 border-2 border-gray-300 hover:border-gray-900 transition-all duration-300 rounded-lg hover:bg-gray-50"
                >
                  <MinusIcon className="h-5 w-5" />
                </button>
                <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 border-2 border-gray-300 hover:border-gray-900 transition-all duration-300 rounded-lg hover:bg-gray-50"
                >
                  <PlusIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-6">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 px-8 text-lg font-bold tracking-wide hover:bg-gray-800 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl"
              >
                ADD TO CART
              </button>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="flex-1 flex items-center justify-center space-x-3 py-4 border-2 border-gray-300 hover:border-gray-900 transition-all duration-300 rounded-lg hover:bg-gray-50"
                >
                  {isFavorited ? (
                    <HeartSolidIcon className="h-6 w-6 text-red-500" />
                  ) : (
                    <HeartIcon className="h-6 w-6" />
                  )}
                  <span className="font-bold tracking-wide">WISHLIST</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-3 py-4 border-2 border-gray-300 hover:border-gray-900 transition-all duration-300 rounded-lg hover:bg-gray-50">
                  <ShareIcon className="h-6 w-6" />
                  <span className="font-bold tracking-wide">SHARE</span>
                </button>
              </div>
            </div>

            {/* Product Details */}
            <div className="pt-8 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">PRODUCT DETAILS</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Category:</span>
                  <span className="uppercase tracking-wide">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Material:</span>
                  <span>100% Cotton</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Care:</span>
                  <span>Machine wash cold</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Origin:</span>
                  <span>Made in Europe</span>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">SHIPPING & RETURNS</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Free shipping on orders over €80</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Express 24/48 hours delivery</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Easy returns within 14 days</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Multiple payment methods</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

