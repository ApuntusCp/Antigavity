'use client';

import { useEffect, useState } from 'react';
import { PRODUCTION_LEAD_TIME } from '@/utils/m3-catalog';
import Image from 'next/image';
import Link from 'next/link';
import { trackViewItem, trackAddToCart } from '@/utils/analytics-events';
import {
  ArrowLeft,
  ZoomIn,
  Smartphone,
  Wifi,
  Truck,
  Download,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Upload,
  Store,
  Link2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { useCart } from '@/components/CartContext';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

const MAX_LOGO_BYTES = 2 * 1024 * 1024; // 2 MB

function isValidHttpUrl(value) {
  try {
    const u = new URL(value.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function PosterProductClient({ product }) {
  const { addToCart } = useCart();
  const variants = Array.isArray(product.variants) && product.variants.length > 0 ? product.variants : null;
  const [selectedVariant, setSelectedVariant] = useState(variants ? variants[0] : null);
  const [zoomed, setZoomed] = useState(false);
  const [nfcTriggered, setNfcTriggered] = useState(false);

  const isDigital = product.productType === 'digital';
  const isCustomizable =
    !isDigital &&
    Boolean(
      product.nfcDemo ||
        (product.sku || '').toLowerCase().includes('placa') ||
        (product.sku || '').toLowerCase().includes('kit')
    );

  const [businessName, setBusinessName] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [logoName, setLogoName] = useState('');
  const [logoPreview, setLogoPreview] = useState('');
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    trackViewItem(product);
  }, [product?.sku]);

  const activePrice = selectedVariant?.price || product.discountPrice || product.price || 0;
  const hasImage = Array.isArray(product.images) && product.images.length > 0 && product.images[0];

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFormErrors((prev) => ({ ...prev, logo: 'Sube una imagen PNG, JPG, WEBP o SVG.' }));
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setFormErrors((prev) => ({ ...prev, logo: 'El logo no debe superar 2 MB.' }));
      return;
    }

    setFormErrors((prev) => ({ ...prev, logo: '' }));
    setLogoName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validateCustomization = () => {
    if (!isCustomizable) return true;
    const nextErrors = {};
    if (businessName.trim().length < 2) {
      nextErrors.businessName = 'Escribe el nombre de tu negocio (mínimo 2 caracteres).';
    }
    if (!isValidHttpUrl(targetUrl)) {
      nextErrors.targetUrl = 'Ingresa un enlace válido que empiece por https:// o http://';
    }
    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleAdd = () => {
    if (!validateCustomization()) return;

    const itemToAdd = {
      ...product,
      price: activePrice,
      discountPrice: selectedVariant ? null : product.discountPrice,
      variantName: selectedVariant?.name || null,
      customization: isCustomizable
        ? {
            businessName: businessName.trim(),
            targetUrl: targetUrl.trim(),
            logoName: logoName || 'Sin logo adjunto',
            logoPreview: logoPreview && logoPreview.length <= 65000 ? logoPreview : '',
          }
        : null,
    };

    trackAddToCart(itemToAdd, 1);
    addToCart(itemToAdd, 1);
  };

  const previewLabel = businessName.trim() || 'TU NEGOCIO AQUÍ';
  const previewDomain = targetUrl.trim()
    ? targetUrl.trim().replace(/^https?:\/\//i, '').slice(0, 34)
    : 'tu-enlace-o-menu.com';

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-20 text-[var(--blanco)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10">
        <Link
          href="/shop"
          className="gca-font-editorial inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-[var(--lima)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a la tienda</span>
        </Link>
        <span
          className={`rounded-none px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
            isDigital ? 'bg-[var(--oro)] text-[var(--tinta)]' : 'bg-[var(--lima)] text-[var(--tinta)]'
          }`}
        >
          {product.universe || (isDigital ? 'Digital' : 'Físico')}
        </span>
      </div>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-4 sm:px-10 lg:grid-cols-12">
        {/* Galería póster + Vista previa en vivo + Demo NFC/QR */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative flex min-h-[440px] sm:min-h-[540px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reducir zoom' : 'Ampliar zoom'}
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-none border border-white/20 bg-black/65 px-3.5 py-1.5 text-xs font-semibold text-[var(--blanco)] hover:border-[var(--lima)]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{zoomed ? '100%' : 'Zoom'}</span>
            </button>

            <div className={`relative transition-transform duration-500 ${zoomed ? 'scale-125' : 'scale-100'}`}>
              {nfcTriggered && (
                <span aria-hidden="true" className="gca-nfc-wave absolute inset-0 rounded-none border-2 border-[var(--lima)]" />
              )}

              {hasImage && !isCustomizable ? (
                <div className="relative h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-none">
                  <Image
                    src={product.images[0]}
                    alt={product.name || product.title}
                    fill
                    sizes="(max-width: 768px) 288px, 384px"
                    className="object-contain"
                    priority
                  />
                </div>
              ) : isCustomizable ? (
                <div className="flex h-72 w-72 sm:h-80 sm:w-80 flex-col items-center justify-between rounded-3xl border-2 border-[var(--lima)]/80 bg-gradient-to-br from-[#141d0f] via-[#0c1109] to-[#070907] p-6 text-center shadow-[0_0_50px_rgba(200,255,46,0.14)]">
                  <div className="flex w-full items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[var(--oro)]">
                    <span>NFC + QR</span>
                    <span>GCA</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt={`Logo de ${previewLabel}`}
                        className="h-12 w-12 rounded-none object-contain bg-white/10 p-1"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-none border border-dashed border-white/25 text-[10px] text-[var(--muted)]">
                        LOGO
                      </div>
                    )}
                    <p className="gca-font-display text-lg sm:text-xl leading-tight text-[var(--blanco)] line-clamp-2">
                      {previewLabel}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex h-20 w-20 items-center justify-center rounded-none border border-white/30 bg-white p-2">
                      <div className="grid h-full w-full grid-cols-3 gap-1">
                        <span className="bg-black rounded-xs" />
                        <span className="bg-transparent" />
                        <span className="bg-black rounded-xs" />
                        <span className="bg-transparent" />
                        <span className="bg-black rounded-xs" />
                        <span className="bg-transparent" />
                        <span className="bg-black rounded-xs" />
                        <span className="bg-transparent" />
                        <span className="bg-black rounded-xs" />
                      </div>
                    </div>
                    <span className="max-w-[220px] truncate font-mono text-[10px] text-[var(--lima)]">
                      {previewDomain}
                    </span>
                  </div>
                </div>
              ) : (
                <svg viewBox="0 0 320 320" className="h-64 w-64 sm:h-80 sm:w-80">
                  <rect
                    x="45"
                    y="45"
                    width="230"
                    height="230"
                    rx="26"
                    fill={isDigital ? '#151208' : '#10190C'}
                    stroke={isDigital ? '#E8B931' : '#C8FF2E'}
                    strokeWidth="4"
                  />
                  <rect x="105" y="95" width="110" height="110" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="6 4" />
                  <rect x="135" y="125" width="50" height="50" rx="8" fill={isDigital ? '#E8B931' : '#C8FF2E'} />
                  <text x="160" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" letterSpacing="3">
                    GCA PHYGITAL
                  </text>
                </svg>
              )}
            </div>

            {isCustomizable && (
              <p className="mt-4 text-xs text-[var(--muted)]">
                Vista previa en vivo de tu placa personalizada
              </p>
            )}

            {product.nfcDemo && (
              <div className="mt-4 flex flex-col items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={() => setNfcTriggered((v) => !v)}
                  className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-none border border-[var(--lima)] bg-black/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--lima)] hover:bg-[var(--lima)] hover:text-[var(--tinta)]"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>{nfcTriggered ? 'Menú / Portafolio abierto ✓' : 'Simular acercar celular (NFC/QR)'}</span>
                </button>
                {nfcTriggered && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--lima)]">
                    <Wifi className="h-3.5 w-3.5" />
                    <span>Lectura instantánea &lt; 0.3s sin instalar aplicaciones</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Info + Variantes + Personalización + Entrega + CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
              {product.category} · {product.categoryGroup}
            </span>
            <h1 className="gca-font-display mt-3 text-4xl sm:text-6xl text-[var(--blanco)]">
              {product.name || product.title}
            </h1>
            <p className="mt-4 text-base text-[var(--muted)]">{product.description}</p>

            <div className="mt-6">
              <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Precio COP</span>
              <p className="gca-font-display text-5xl text-[var(--lima)]">{formatCOP(activePrice)}</p>
            </div>

            {variants && (
              <div className="mt-7">
                <span className="gca-font-editorial block text-xs font-bold uppercase tracking-widest text-[var(--blanco)]">
                  Selecciona variante
                </span>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {variants.map((variant) => {
                    const active = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-none border p-4 text-left transition-colors ${
                          active
                            ? 'border-[var(--lima)] bg-[var(--lima)]/10'
                            : 'border-white/15 bg-[var(--bg-2)] hover:border-white/35'
                        }`}
                      >
                        <span className="block text-sm font-bold text-[var(--blanco)]">{variant.name}</span>
                        <span className="mt-1 block text-xs font-bold text-[var(--oro)]">{formatCOP(variant.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Personalización de placa */}
            {isCustomizable && (
              <div className="mt-7 rounded-none border border-[var(--lima)]/35 bg-[var(--bg-2)] p-5 space-y-4">
                <div>
                  <h2 className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--lima)]">
                    Personaliza tu placa
                  </h2>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Grabamos el nombre de tu negocio y programamos el chip NFC + código QR con tu enlace.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="custom-business-name" className="flex items-center gap-1.5 text-xs font-semibold text-[var(--blanco)]">
                    <Store className="h-3.5 w-3.5 text-[var(--oro)]" />
                    <span>Nombre del negocio *</span>
                  </label>
                  <input
                    id="custom-business-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      if (formErrors.businessName) setFormErrors((p) => ({ ...p, businessName: '' }));
                    }}
                    placeholder="Ej: Panadería La Esquina"
                    className="w-full rounded-none border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[var(--blanco)] outline-none focus:border-[var(--lima)]"
                  />
                  {formErrors.businessName && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{formErrors.businessName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="custom-target-url" className="flex items-center gap-1.5 text-xs font-semibold text-[var(--blanco)]">
                    <Link2 className="h-3.5 w-3.5 text-[var(--oro)]" />
                    <span>Enlace de destino (menú, WhatsApp o Instagram) *</span>
                  </label>
                  <input
                    id="custom-target-url"
                    type="url"
                    value={targetUrl}
                    onChange={(e) => {
                      setTargetUrl(e.target.value);
                      if (formErrors.targetUrl) setFormErrors((p) => ({ ...p, targetUrl: '' }));
                    }}
                    placeholder="https://wa.me/573027697935"
                    className="w-full rounded-none border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[var(--blanco)] outline-none focus:border-[var(--lima)]"
                  />
                  {formErrors.targetUrl && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{formErrors.targetUrl}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="custom-logo" className="flex items-center gap-1.5 text-xs font-semibold text-[var(--blanco)]">
                    <Upload className="h-3.5 w-3.5 text-[var(--oro)]" />
                    <span>Logo de tu negocio (opcional, máx. 2 MB)</span>
                  </label>
                  <input
                    id="custom-logo"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoChange}
                    className="block w-full text-xs text-[var(--muted)] file:mr-3 file:rounded-none file:border-0 file:bg-white/10 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-[var(--blanco)] hover:file:bg-[var(--lima)] hover:file:text-[var(--tinta)]"
                  />
                  {logoName && <p className="text-xs text-[var(--lima)]">Archivo cargado: {logoName}</p>}
                  {formErrors.logo && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{formErrors.logo}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Bloque de entrega transparente */}
            <div className="mt-7 rounded-none border border-white/15 bg-[var(--bg-2)] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--blanco)]">
                {isDigital ? <Download className="h-4 w-4 text-[var(--oro)]" /> : <Truck className="h-4 w-4 text-[var(--lima)]" />}
                <span>{isDigital ? 'Descarga digital inmediata protegida' : 'Producción y envío en Colombia'}</span>
              </div>
              {!isDigital && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <Clock className="h-4 w-4 shrink-0 text-[var(--oro)]" />
                  <span>
                    <strong className="text-[var(--blanco)]">Tiempo de producción:</strong>{' '}
                    {product.delivery?.productionTime || PRODUCTION_LEAD_TIME}
                  </span>
                </p>
              )}
              {(product.delivery?.eta || !isDigital) && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--lima)]" />
                  <span>
                    {!isDigital && <strong className="text-[var(--blanco)]">Tiempo de envío: </strong>}
                    {product.delivery?.eta || 'En el transcurso de 5 días hábiles colombianos'}
                  </span>
                </p>
              )}
              {product.delivery?.format && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--oro)]" />
                  <span>Formato: {product.delivery.format}</span>
                </p>
              )}
              {product.delivery?.license && (
                <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--oro)]" />
                  <span>Licencia: {product.delivery.license}</span>
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleAdd}
              className="gca-magnetic-btn gca-font-editorial flex w-full items-center justify-center gap-2 rounded-none bg-[var(--lima)] py-4 text-sm font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Añadir al carrito · {formatCOP(activePrice)}</span>
            </button>
            <p className="flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck className="h-4 w-4 text-[var(--oro)]" />
              <span>Pago seguro con Bold (PSE, Nequi, Tarjetas)</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
