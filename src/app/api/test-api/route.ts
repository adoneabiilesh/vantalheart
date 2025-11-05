import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      message: 'API is working correctly',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      features: [
        'NFC wear-to-earn rewards',
        'Creator tokenization',
        'DeFi staking and farming',
        'Governance participation',
        'Physical-digital asset bridging'
      ]
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'API test failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
