'use client';

export function hasAnalyticsConsent() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('gca_cookie_consent') === 'accepted';
  } catch {
    return false;
  }
}

function sendEvent(gaName, fbName, params = {}) {
  if (!hasAnalyticsConsent()) return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', gaName, params);
    }
    if (typeof window.fbq === 'function' && fbName) {
      window.fbq('track', fbName, params);
    }
  } catch {
    // No bloquear UX si el bloqueador de anuncios impide scripts de analítica
  }
}

export function trackViewItem(product) {
  if (!product) return;
  const price = Number(product.discountPrice || product.price) || 0;
  sendEvent('view_item', 'ViewContent', {
    currency: 'COP',
    value: price,
    content_ids: [product.sku || product.id],
    content_name: product.name || product.title,
    content_type: 'product',
  });
}

export function trackAddToCart(product, quantity = 1) {
  if (!product) return;
  const price = Number(product.discountPrice || product.price) || 0;
  sendEvent('add_to_cart', 'AddToCart', {
    currency: 'COP',
    value: price * quantity,
    content_ids: [product.sku || product.id],
    content_name: product.name || product.title,
    content_type: 'product',
    num_items: quantity,
  });
}

export function trackBeginCheckout(cart = [], total = 0) {
  sendEvent('begin_checkout', 'InitiateCheckout', {
    currency: 'COP',
    value: Number(total) || 0,
    num_items: cart.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0),
    content_ids: cart.map((i) => i.sku || i.id).filter(Boolean),
  });
}

export function trackPurchase({ orderId, total = 0, items = [] }) {
  sendEvent('purchase', 'Purchase', {
    transaction_id: orderId || '',
    currency: 'COP',
    value: Number(total) || 0,
    num_items: items.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0),
    content_ids: items.map((i) => i.sku || i.id).filter(Boolean),
    content_type: 'product',
  });
}

export function trackWhatsAppClick(source = 'site', label = '') {
  sendEvent('contact_whatsapp', 'Contact', {
    source,
    label,
  });
}

export function trackFormSubmit(formName = 'contact') {
  sendEvent('generate_lead', 'Lead', {
    form_name: formName,
  });
}
