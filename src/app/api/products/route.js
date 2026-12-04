import { db } from '@/utils/firebase';
import { fetchM3Catalog } from '@/utils/m3-catalog';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const products = await fetchM3Catalog(db);

    const origin = request.headers.get('origin');
    const allowedOrigins = [
      'https://lagrancolinaarquitectos.com',
      'https://www.lagrancolinaarquitectos.com',
      'http://localhost:3000',
    ];
    const corsOrigin = origin && allowedOrigins.includes(origin) ? origin : 'https://lagrancolinaarquitectos.com';

    return NextResponse.json(
      {
        success: true,
        source: 'operational_data/gca_inventory_global_v2',
        count: products.length,
        products,
      },
      {
        headers: {
          'Access-Control-Allow-Origin': corsOrigin,
          'Access-Control-Allow-Methods': 'GET, OPTIONS',
          'Cache-Control': 'no-store, max-age=0, must-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Error in /api/products route:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        products: [],
      },
      { status: 500 }
    );
  }
}
