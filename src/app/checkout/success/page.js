'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { db } from '../../../utils/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { CheckCircle, Loader2, ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';
import { trackPurchase } from '../../../utils/analytics-events';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [order, setOrder] = useState(null);
  const [downloadingSku, setDownloadingSku] = useState(null);

  const handleDigitalDownload = async (sku) => {
    if (!orderId || !sku) return;
    setDownloadingSku(sku);
    try {
      const res = await fetch('/api/digital/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, sku }),
      });
      const data = await res.json();
      if (data?.downloadUrl) {
        window.location.href = data.downloadUrl;
      }
    } catch (e) {
      console.error('Error descargando archivo digital:', e);
    } finally {
      setDownloadingSku(null);
    }
  };

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }

    async function processSuccess() {
      try {
        const orderRef = doc(db, 'orders', orderId);
        const orderSnap = await getDoc(orderRef);

        if (orderSnap.exists()) {
          const orderData = orderSnap.data();
          setOrder(orderData);
          trackPurchase({
            orderId,
            total: orderData.total || 0,
            items: orderData.items || [],
          });
          // La actualización de estado, descuento de inventario y notificación a Telegram
          // AHORA se manejan de manera 100% segura en el backend mediante el Webhook de Bold
          // (/api/checkout/webhook). El cliente no puede falsificar esto nunca más.
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error processing success:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    processSuccess();
  }, [orderId, router]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 size={48} className="text-brand-gold animate-spin mb-4" />
        <h2 className="text-white font-tussilago text-2xl">Verificando tu pago...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-red-500 font-tussilago text-3xl mb-4">Error al verificar la orden</h2>
        <p className="text-gray-400 mb-8 max-w-md">No pudimos encontrar tu orden o hubo un problema de conexión. Si tu pago fue debitado, por favor contáctanos.</p>
        <Link href="/" className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-brand-gold transition-colors">
          Volver al Inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-24 h-24 bg-green-500/20 rounded-none flex items-center justify-center mb-8 border border-green-500/50 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
        <CheckCircle size={48} className="text-green-500" />
      </div>
      
      <h1 className="text-white font-bolton text-4xl mb-4">¡Pago Exitoso!</h1>
      <p className="text-gray-400 mb-2 text-lg">Gracias por tu compra, <span className="text-white font-bold">{order?.customer?.name}</span>.</p>
      <p className="text-gray-300 text-sm mb-8 max-w-lg leading-relaxed">
        Hemos recibido tu orden por <strong className="text-[var(--lima)]">{new Intl.NumberFormat('es-CO', {style: 'currency', currency: 'COP', maximumFractionDigits: 0}).format(order?.total || 0)}</strong>.
        {order?.customer?.city ? <> Estado de envío hacia <strong className="text-white">{order.customer.city}</strong>.</> : null}
      </p>

      {order?.status === 'paid' && Array.isArray(order?.items) && order.items.some((i) => i.productType === 'digital' || i.productType === 'pack') && (
        <div className="mb-10 w-full max-w-lg rounded-none border border-[var(--lima)]/40 bg-[var(--bg-2)] p-6 text-left">
          <p className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--lima)] mb-3">
            Descargas digitales protegidas (enlace temporal 15 min)
          </p>
          <div className="space-y-3">
            {order.items
              .filter((i) => i.productType === 'digital' || i.productType === 'pack')
              .map((item) => {
                const sku = item.sku || item.id;
                return (
                  <div key={sku} className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                    <span className="text-sm font-semibold text-white">{item.name || item.title}</span>
                    <button
                      type="button"
                      onClick={() => handleDigitalDownload(sku)}
                      disabled={downloadingSku === sku}
                      className="inline-flex items-center gap-2 rounded-none bg-[var(--lima)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)] disabled:opacity-50"
                    >
                      <Download size={14} />
                      <span>{downloadingSku === sku ? 'Generando...' : 'Descargar'}</span>
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="px-8 py-4 rounded-none bg-[var(--lima)] text-[var(--tinta)] font-bold uppercase tracking-widest text-xs hover:bg-[var(--oro)] transition-all">
          Seguir Comprando
        </Link>
        <Link href="/" className="px-8 py-4 rounded-none bg-transparent border border-white/25 text-white font-bold uppercase tracking-widest text-xs hover:border-[var(--lima)] transition-all flex items-center gap-2">
          Volver al Inicio <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-12">
      <Suspense fallback={<div className="text-center py-20 text-brand-gold"><Loader2 size={40} className="animate-spin mx-auto" /></div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
