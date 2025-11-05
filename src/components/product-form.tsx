'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ImageUpload } from '@/components/image-upload';
import { trpc } from '@/lib/trpc';
import { useRouter } from 'next/navigation';

interface ProductFormProps {
  productId?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function ProductForm({ productId, onSuccess, onCancel }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    salePrice: '',
    category: '',
    images: [] as string[],
    nfcEnabled: false,
    published: false,
  });

  // Fetch existing product data if editing
  const { data: existingProduct } = trpc.products.getById.useQuery(productId || '', {
    enabled: !!productId,
  });

  // Set form data when existing product loads
  React.useEffect(() => {
    if (existingProduct) {
      setFormData({
        name: existingProduct.name || '',
        description: existingProduct.description || '',
        price: existingProduct.price?.toString() || '',
        salePrice: existingProduct.sale_price?.toString() || '',
        category: existingProduct.category || '',
        images: existingProduct.images || [],
        nfcEnabled: existingProduct.nfc_enabled || false,
        published: existingProduct.published || false,
      });
    }
  }, [existingProduct]);

  const createProduct = trpc.products.create.useMutation();
  const updateProduct = trpc.products.update.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleImagesChange = (images: string[]) => {
    setFormData(prev => ({ ...prev, images }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        salePrice: formData.salePrice ? parseFloat(formData.salePrice) : undefined,
        images: formData.images,
        category: formData.category,
        nfcEnabled: formData.nfcEnabled,
        published: formData.published,
      };

      if (productId) {
        await updateProduct.mutateAsync({
          id: productId,
          ...productData,
        });
      } else {
        await createProduct.mutateAsync(productData);
      }

      onSuccess?.();
      router.push('/creator-dashboard');
    } catch (error) {
      console.error('Error saving product:', error);
      // You could add a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{productId ? 'Edit Product' : 'Create New Product'}</CardTitle>
        <CardDescription>
          {productId ? 'Update your product information' : 'Add a new product to your store'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter product name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hoodies">Hoodies</SelectItem>
                  <SelectItem value="tees">T-Shirts</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                  <SelectItem value="shoes">Shoes</SelectItem>
                  <SelectItem value="pants">Pants</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              placeholder="Describe your product"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price">Price (€) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                required
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salePrice">Sale Price (€)</Label>
              <Input
                id="salePrice"
                name="salePrice"
                type="number"
                step="0.01"
                min="0"
                value={formData.salePrice}
                onChange={handleInputChange}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Product Images</Label>
            <ImageUpload
              images={formData.images}
              onImagesChange={handleImagesChange}
              maxImages={5}
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.nfcEnabled}
                onChange={(e) => setFormData(prev => ({ ...prev, nfcEnabled: e.target.checked }))}
                className="rounded"
              />
              <span className="text-sm">Enable NFC features</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                className="rounded"
              />
              <span className="text-sm">Publish immediately</span>
            </label>
          </div>

          <div className="flex justify-end space-x-4">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : productId ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

