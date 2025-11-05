import { NextRequest, NextResponse } from 'next/server';
import { uploadMultipleImages, cloudinary } from '@/lib/cloudinary';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    const folder = formData.get('folder') as string || 'vantelheart';

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      );
    }

    // Convert files to buffers
    const fileBuffers = await Promise.all(
      files.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        return Buffer.from(arrayBuffer);
      })
    );

    // Upload to Cloudinary
    const uploadResults = await uploadMultipleImages(fileBuffers, {
      folder,
      resource_type: 'image',
      overwrite: false,
    });

    return NextResponse.json({
      success: true,
      images: uploadResults,
    });
  } catch (error) {
    console.error('Image upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload images' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const publicId = searchParams.get('publicId');
  const transformations = searchParams.get('transformations');

  if (!publicId) {
    return NextResponse.json(
      { error: 'Public ID is required' },
      { status: 400 }
    );
  }

  try {
    // Generate optimized URL
    const optimizedUrl = transformations
      ? cloudinary.url(publicId, JSON.parse(transformations))
      : cloudinary.url(publicId);

    return NextResponse.json({
      url: optimizedUrl,
    });
  } catch (error) {
    console.error('Image URL generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate image URL' },
      { status: 500 }
    );
  }
}
