'use client';

import { useCart } from "./CartContext";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, Layers, Cpu, Sparkles } from "lucide-react";
import { trackBeginCheckout, trackWhatsAppClick } from "../utils/analytics-events";

const formatCOP = (value) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (!isCartOpen) return null;

  const hasPhysical = cart.some((item) => item.productType !== 'digital');
  const whatsappText = encodeURIComponent(
    `Hola La Gran Colina Arquitectos (GCA Phygital), quiero confirmar este pedido:\n` +
      cart
        .map(
          (i) =>
            `• ${i.quantity}x ${i.title || i.name}${i.variantName ? ` (${i.variantName})` : ''}${
              i.customization?.businessName
                ? ` [Negocio: ${i.customization.businessName} | Enlace: ${i.customization.targetUrl}${
                    i.customization.logoName ? ` | Logo: ${i.customization.logoName}` : ''
                  }]`
                : ''
            } — ${formatCOP((i.discountPrice || i.price) * i.quantity)}`
        )
        .join('\n') +
      `\nSubtotal: ${formatCOP(cartTotal)}`
  );

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras GCA Phygital"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/15 bg-[var(--bg)] text-[var(--blanco)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[var(--bg-2)] px-6 py-5 shrink-0">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-[var(--lima)] text-[var(--tinta)]">
              <ShoppingBag size={18} />
            </span>
            <div>
              <h2 className="gca-font-display text-2xl tracking-tight text-[var(--blanco)]">
                TU SELECCIÓN
              </h2>
              <p className="text-[11px] uppercase tracking-widest text-[var(--muted)]">
                GCA Phygital · COP
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Cerrar carrito"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-none border border-white/15 p-2 text-[var(--blanco)] transition-colors hover:border-[var(--lima)] hover:text-[var(--lima)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-[var(--bg-2)] text-[var(--lima)]">
                <ShoppingBag size={30} />
              </div>
              <div>
                <p className="text-base font-medium text-[var(--blanco)]">Tu carrito está vacío</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  Explora placas NFC/QR, software y planos
                </p>
              </div>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="gca-font-editorial rounded-none bg-[var(--lima)] px-7 py-3 text-xs font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
              >
                Ir a la tienda
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => {
                const key = item.cartItemKey || item.id || item.sku || index;
                const unitPrice = item.discountPrice || item.price || 0;
                const typeLabel =
                  item.productType === 'digital'
                    ? 'Digital'
                    : item.productType === 'pack'
                    ? 'Pack'
                    : 'Físico';

                return (
                  <div
                    key={key}
                    className="flex gap-4 rounded-none border border-white/10 bg-[var(--bg-2)] p-4 transition-colors hover:border-[var(--lima)]/40"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-none border border-white/10 bg-black/50 flex items-center justify-center">
                      {item.images && item.images.length > 0 ? (
                        <Image
                          src={item.images[0]}
                          alt={item.title || item.name || 'Producto GCA'}
                          fill
                          sizes="80px"
                          loading="lazy"
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-[var(--lima)]">
                          {typeLabel === 'Digital' ? <Cpu size={24} /> : typeLabel === 'Pack' ? <Sparkles size={24} /> : <Layers size={24} />}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block rounded-none bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--lima)]">
                            {typeLabel}
                          </span>
                          <h3 className="mt-1 text-sm font-bold text-[var(--blanco)] line-clamp-1">
                            {item.title || item.name}
                          </h3>
                          {item.variantName && (
                            <p className="text-xs text-[var(--muted)]">{item.variantName}</p>
                          )}
                          {item.customization?.businessName && (
                            <div className="mt-1.5 space-y-0.5 rounded-none border border-white/10 bg-black/30 px-2.5 py-1.5 text-[11px] text-[var(--muted)]">
                              <p className="text-[var(--blanco)] font-medium truncate">
                                Negocio: {item.customization.businessName}
                              </p>
                              <p className="truncate">Enlace: {item.customization.targetUrl}</p>
                              {item.customization.logoName && (
                                <p className="truncate text-[var(--lima)]">Logo: {item.customization.logoName}</p>
                              )}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(key)}
                          aria-label={`Eliminar ${item.title || item.name || 'producto'} del carrito`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2 text-[var(--muted)] transition-colors hover:text-red-400"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-none border border-white/15 bg-black/40">
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity - 1)}
                            aria-label="Disminuir cantidad"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[var(--muted)] hover:text-[var(--lima)]"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity + 1)}
                            aria-label="Aumentar cantidad"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[var(--muted)] hover:text-[var(--lima)]"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <span className="gca-font-editorial text-sm font-bold text-[var(--oro)]">
                          {formatCOP(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="shrink-0 space-y-4 border-t border-white/10 bg-[var(--bg-2)] px-6 py-6">
            <div className="flex items-end justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                Subtotal
              </span>
              <span className="gca-font-display text-3xl text-[var(--lima)]">
                {formatCOP(cartTotal)}
              </span>
            </div>
            <p className="text-xs text-[var(--muted)]">
              {hasPhysical
                ? 'Envío nacional calculado en checkout. Descargas digitales al instante.'
                : 'Pedido 100% digital: envío $0 COP y descarga protegida inmediata tras el pago.'}
            </p>

            <div className="space-y-2.5">
              <Link
                href="/checkout"
                onClick={() => {
                  trackBeginCheckout(cart, cartTotal);
                  setIsCartOpen(false);
                }}
                className="block"
              >
                <button
                  type="button"
                  className="gca-magnetic-btn gca-font-editorial w-full rounded-none bg-[var(--lima)] py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
                >
                  Finalizar compra en línea
                </button>
              </Link>

              <a
                href={`https://wa.me/573027697935?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('cart_drawer', 'pedido_carrito')}
                className="gca-font-editorial flex w-full items-center justify-center gap-2 rounded-none border border-white/20 bg-black/40 py-3 text-xs font-bold uppercase tracking-widest text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]"
              >
                <MessageCircle size={15} />
                <span>Pedir por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
