import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  const startTime = Date.now();
  
  try {
    // Check environment variables
    const envCheck = {
      supabase: !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      nextauth: !!(process.env.NEXTAUTH_URL && process.env.NEXTAUTH_SECRET),
      stripe: !!(process.env.STRIPE_PUBLISHABLE_KEY && process.env.STRIPE_SECRET_KEY),
      cloudinary: !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY),
      blockchain: !!(process.env.SOLANA_RPC_URL && process.env.POLYGON_ZKEVM_RPC_URL),
    };

    // Check database connection
    let dbStatus = 'unknown';
    let dbError = null;
    
    if (envCheck.supabase) {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );
        
        const { data, error } = await supabase
          .from('users')
          .select('count')
          .limit(1);
          
        if (error) {
          dbStatus = 'error';
          dbError = error.message;
        } else {
          dbStatus = 'connected';
        }
      } catch (error) {
        dbStatus = 'error';
        dbError = error instanceof Error ? error.message : 'Unknown error';
      }
    }

    // Check external services
    const services = {
      database: {
        status: dbStatus,
        error: dbError,
        required: true
      },
      stripe: {
        status: envCheck.stripe ? 'configured' : 'missing',
        required: true
      },
      cloudinary: {
        status: envCheck.cloudinary ? 'configured' : 'missing',
        required: true
      },
      blockchain: {
        status: envCheck.blockchain ? 'configured' : 'missing',
        required: false
      }
    };

    const overallStatus = Object.values(services).every(service => 
      service.status === 'connected' || service.status === 'configured' || !service.required
    ) ? 'healthy' : 'degraded';

    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      status: overallStatus,
      timestamp: new Date().toISOString(),
      responseTime: `${responseTime}ms`,
      version: '1.0.0',
      environment: process.env.NODE_ENV,
      services,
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
        status: 'error',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
        responseTime: `${Date.now() - startTime}ms`
      },
      { status: 500 }
    );
  }
}
