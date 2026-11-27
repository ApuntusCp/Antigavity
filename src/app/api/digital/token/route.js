import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';
import { createDigitalDownloadToken } from '@/utils/digital-token';

export async function POST(request) {
  try {
    const { orderId, sku } = await request.json();

    if (!orderId || typeof orderId !== 'string' || !sku || typeof sku !== 'string') {
      return NextResponse.json({ error: 'orderId y sku son requeridos' }, { status: 400 });
    }

    const orderSnap = await adminDb.collection('orders').doc(orderId).get();
    if (!orderSnap.exists) {
      return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 });
    }

    const order = orderSnap.data();
    if (order.status !== 'paid') {
      return NextResponse.json({ error: 'La orden aún no registra pago aprobado' }, { status: 403 });
    }

    const items = Array.isArray(order.items) ? order.items : [];
    const hasItem = items.some(
      (item) => (item.sku && item.sku === sku) || (item.id && item.id === sku)
    );
    if (!hasItem) {
      return NextResponse.json({ error: 'El producto no pertenece a esta orden' }, { status: 403 });
    }

    const token = createDigitalDownloadToken({ orderId, sku });
    return NextResponse.json(
      {
        success: true,
        downloadUrl: `/api/digital/download?token=${encodeURIComponent(token)}`,
        expiresInSeconds: 900,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('[Digital Token] Error:', error.message);
    return NextResponse.json({ error: 'No fue posible generar el enlace firmado' }, { status: 500 });
  }
}
