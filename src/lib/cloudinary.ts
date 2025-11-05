import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

export interface UploadOptions {
  folder?: string;
  transformation?: any;
  resource_type?: 'image' | 'video' | 'raw' | 'auto';
  public_id?: string;
  overwrite?: boolean;
  invalidate?: boolean;
}

/**
 * Upload a single image to Cloudinary
 */
export async function uploadImage(
  file: Buffer | string,
  options: UploadOptions = {}
): Promise<UploadResult> {
  try {
    const result = await cloudinary.uploader.upload(file as string, {
      folder: options.folder || 'vantelheart',
      resource_type: options.resource_type || 'image',
      public_id: options.public_id,
      overwrite: options.overwrite || false,
      invalidate: options.invalidate || true,
      transformation: options.transformation,
    });

    return {
      public_id: result.public_id,
      secure_url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload image to Cloudinary');
  }
}

/**
 * Upload multiple images to Cloudinary
 */
export async function uploadMultipleImages(
  files: Array<Buffer | string>,
  options: UploadOptions = {}
): Promise<UploadResult[]> {
  try {
    const uploadPromises = files.map((file, index) =>
      uploadImage(file, {
        ...options,
        public_id: options.public_id ? `${options.public_id}_${index}` : undefined,
      })
    );

    const results = await Promise.all(uploadPromises);
    return results;
  } catch (error) {
    console.error('Cloudinary multiple upload error:', error);
    throw new Error('Failed to upload images to Cloudinary');
  }
}

/**
 * Delete an image from Cloudinary
 */
export async function deleteImage(publicId: string): Promise<boolean> {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === 'ok';
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    return false;
  }
}

/**
 * Delete multiple images from Cloudinary
 */
export async function deleteMultipleImages(publicIds: string[]): Promise<boolean> {
  try {
    const result = await cloudinary.api.delete_resources(publicIds);
    return result.deleted && Object.keys(result.deleted).length === publicIds.length;
  } catch (error) {
    console.error('Cloudinary multiple delete error:', error);
    return false;
  }
}

/**
 * Generate optimized image URL with transformations
 */
export function getOptimizedImageUrl(
  publicId: string,
  transformations: any = {}
): string {
  return cloudinary.url(publicId, {
    ...transformations,
    secure: true,
  });
}

/**
 * Generate responsive image URLs for different screen sizes
 */
export function getResponsiveImageUrls(publicId: string) {
  return {
    thumbnail: getOptimizedImageUrl(publicId, {
      width: 150,
      height: 150,
      crop: 'fill',
      quality: 'auto',
    }),
    small: getOptimizedImageUrl(publicId, {
      width: 300,
      height: 300,
      crop: 'fill',
      quality: 'auto',
    }),
    medium: getOptimizedImageUrl(publicId, {
      width: 600,
      height: 600,
      crop: 'fill',
      quality: 'auto',
    }),
    large: getOptimizedImageUrl(publicId, {
      width: 1200,
      height: 1200,
      crop: 'fill',
      quality: 'auto',
    }),
    original: getOptimizedImageUrl(publicId, {
      quality: 'auto',
    }),
  };
}

/**
 * Generate avatar image URL with circular crop
 */
export function getAvatarImageUrl(publicId: string, size: number = 100): string {
  return getOptimizedImageUrl(publicId, {
    width: size,
    height: size,
    crop: 'fill',
    gravity: 'face',
    radius: 'max',
    quality: 'auto',
  });
}

/**
 * Generate product image URL with specific dimensions
 */
export function getProductImageUrl(
  publicId: string,
  width: number = 400,
  height: number = 400
): string {
  return getOptimizedImageUrl(publicId, {
    width,
    height,
    crop: 'fill',
    quality: 'auto',
    format: 'auto',
  });
}

export { cloudinary };
