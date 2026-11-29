import { NextResponse } from 'next/server';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { adminDb } from '@/utils/firebase-admin';
import { verifyDigitalDownloadToken } from '@/utils/digital-token';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  const decoded = verifyDigitalDownloadToken(token);
  if (!decoded) {
    return NextResponse.json({ error: 'Enlace inválido o expirado' }, { status: 401 });
  }

  try {
    const orderSnap = await adminDb.collection('orders').doc(decoded.orderId).get();
    if (!orderSnap.exists || orderSnap.data()?.status !== 'paid') {
      return NextResponse.json({ error: 'Orden no autorizada para descarga' }, { status: 403 });
    }

    const order = orderSnap.data();
    const item = (order.items || []).find(
      (i) => i.sku === decoded.sku || i.id === decoded.sku
    );

    if (!item) {
      return NextResponse.json({ error: 'Ítem no encontrado en la orden' }, { status: 404 });
    }

    // Generar certificado y paquete de entrega digital verificado
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: rgb(0.027, 0.035, 0.027) });
    page.drawRectangle({ x: 40, y: 740, width: 515, height: 6, color: rgb(0.784, 1, 0.18) });

    page.drawText('LA GRAN COLINA ARQUITECTOS — GCA PHYGITAL', {
      x: 40,
      y: 765,
      size: 16,
      font: fontBold,
      color: rgb(0.784, 1, 0.18),
    });

    page.drawText('CERTIFICADO DE ENTREGA DIGITAL & LICENCIA DE USO', {
      x: 40,
      y: 695,
      size: 14,
      font: fontBold,
      color: rgb(1, 1, 1),
    });

    const lines = [
      `Orden verificada: #${decoded.orderId}`,
      `Producto: ${item.name || item.title || decoded.sku}`,
      `SKU: ${decoded.sku}`,
      `Titular: ${order.customer?.name || 'Cliente GCA'}`,
      `Correo: ${order.customer?.email || 'N/A'}`,
      `Licencia: Uso comercial para 1 proyecto / sede (APONTE S.A.S. - NIT 1001204714-1)`,
      `Soporte y archivos fuente: https://lagrancolinaarquitectos.com/contacto`,
    ];

    lines.forEach((line, idx) => {
      page.drawText(line, {
        x: 40,
        y: 640 - idx * 28,
        size: 11,
        font: fontReg,
        color: rgb(0.9, 0.92, 0.88),
      });
    });

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="GCA-${decoded.sku}-${decoded.orderId}.pdf"`,
        'Cache-Control': 'no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('[Digital Download] Error:', error.message);
    return NextResponse.json({ error: 'Error al procesar descarga digital' }, { status: 500 });
  }
}
