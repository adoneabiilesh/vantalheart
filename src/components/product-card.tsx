'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { HeartIcon, ShoppingCartIcon, EyeIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onLike?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  isLiked?: boolean;
  showCreator?: boolean;
  className?: string;
}

export function ProductCard({ 
  product, 
  onLike, 
  onAddToCart, 
  isLiked = false,
  showCreator = false,
  className = ''
}: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const getDiscountPercentage = () => {
    if (product.sale_price && product.sale_price < product.price) {
      return Math.round(((product.price - product.sale_price) / product.price) * 100);
    }
    return 0;
  };

  const discountPercentage = getDiscountPercentage();

  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 ${className}`}>
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-t-lg">
          <Link href={`/products/${product.id}`}>
            <div className="aspect-square relative">
              <Image
                src={product.images[0] || '/placeholder.jpg'}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Overlay Badges */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {discountPercentage > 0 && (
                  <Badge className="bg-red-500 text-white">
                    -{discountPercentage}%
                  </Badge>
                )}
                {product.nfc_enabled && (
                  <Badge variant="outline" className="bg-green-100 text-green-800">
                    NFC
                  </Badge>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 bg-white/80 hover:bg-white"
                  onClick={(e) => {
                    e.preventDefault();
                    onLike?.(product.id);
                  }}
                >
                  {isLiked ? (
                    <HeartSolidIcon className="h-4 w-4 text-red-500" />
                  ) : (
                    <HeartIcon className="h-4 w-4" />
                  )}
                </Button>
                
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 bg-white/80 hover:bg-white"
                  onClick={(e) => {
                    e.preventDefault();
                    onAddToCart?.(product.id);
                  }}
                >
                  <ShoppingCartIcon className="h-4 w-4" />
                </Button>
              </div>

              {/* Quick View Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button
                  variant="secondary"
                  size="sm"
                  asChild
                >
                  <Link href={`/products/${product.id}`}>
                    <EyeIcon className="h-4 w-4 mr-2" />
                    Quick View
                  </Link>
                </Button>
              </div>
            </div>
          </Link>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-1">
                {product.name}
              </h3>
              <p className="text-xs text-gray-500 capitalize">
                {product.category}
              </p>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            {product.sale_price && product.sale_price < product.price ? (
              <>
                <span className="text-lg font-bold text-red-600">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {product.description}
          </p>

          {/* Features */}
          <div className="flex items-center gap-2 mb-3">
            {product.nfc_enabled && (
              <Badge variant="outline" className="text-xs">
                Wear-to-Earn
              </Badge>
            )}
            <Badge variant="outline" className="text-xs">
              {product.category}
            </Badge>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1"
              asChild
            >
              <Link href={`/products/${product.id}`}>
                View Details
              </Link>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddToCart?.(product.id)}
            >
              <ShoppingCartIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;