export const DEFAULT_NEGOCIOS_CONTENT = {
  badge: 'Para tiendas, restaurantes y negocios de Bogotá',
  heroTitle: 'Que tus clientes te encuentren, vean tu carta y te paguen desde el celular',
  heroSubtitle:
    'Sin enredos ni palabras raras. Te entregamos tu placa con código QR, tu menú o catálogo en internet, te ayudamos a salir en Google y te conectamos con Soluciones Colina para cobrar y facturar.',
  heroCtaText: 'Hablar por WhatsApp',
  packages: [
    {
      id: 'vitrina-qr',
      name: 'Vitrina QR',
      tag: 'Ideal para empezar',
      price: '{{PRECIO}}',
      monthlyOption: 'Opción mensual: {{PRECIO_MENSUAL}}',
      description:
        'Tu placa física personalizada para el mostrador o las mesas. El cliente acerca el celular o escanea el código y abre tu negocio al instante.',
      features: [
        'Placa personalizada con el nombre y logo de tu negocio',
        'Botón directo a tu WhatsApp, horarios y ubicación',
        'Entrega en el transcurso de 5 días hábiles colombianos',
      ],
      whatsappMessage:
        'Hola, quiero información sobre el paquete Vitrina QR para mi negocio.',
    },
    {
      id: 'menu-catalogo',
      name: 'Menú o Catálogo digital',
      tag: 'Más pedido',
      price: '{{PRECIO}}',
      monthlyOption: 'Opción mensual: {{PRECIO_MENSUAL}}',
      description:
        'Muestra tus platos, productos y precios en el celular de tus clientes. Cambia precios o marca productos agotados cuando quieras.',
      features: [
        'Carta o catálogo rápido que carga bien incluso con datos móviles',
        'Pedidos directos a tu WhatsApp sin pagar comisiones por venta',
        'Compatible con tu placa QR/NFC y redes sociales',
      ],
      whatsappMessage:
        'Hola, me interesa el paquete de Menú o Catálogo digital para mi negocio.',
    },
    {
      id: 'cobra-factura',
      name: 'Cobra y factura (Soluciones Colina)',
      tag: 'Control total',
      price: '{{PRECIO}}',
      monthlyOption: 'Plan mensual: {{PRECIO_MENSUAL}}',
      description:
        'Sistema de caja sencillo para registrar ventas, controlar tu plata del día y emitir factura electrónica DIAN sin dolores de cabeza.',
      features: [
        'Cajero fácil de usar desde celular o computador',
        'Facturación electrónica DIAN integrada con APONTE S.A.S.',
        'Soporte cercano por WhatsApp cuando lo necesites',
      ],
      whatsappMessage:
        'Hola, quiero cotizar el paquete Cobra y factura (Soluciones Colina) para mi negocio.',
    },
  ],
  googleSteps: [
    {
      step: '1',
      title: 'Ordenamos tu perfil en Google',
      text: 'Dejamos listo el nombre de tu negocio, teléfono, horario real y fotos claras para que te vean serio desde el primer clic.',
    },
    {
      step: '2',
      title: 'Sales en Google Maps en tu barrio',
      text: 'Cuando alguien busque lo que vendes cerca de tu cuadra en Bogotá, tu local aparece en el mapa con indicaciones para llegar.',
    },
    {
      step: '3',
      title: 'Consigues más reseñas reales',
      text: 'Con tu placa QR en caja o en la mesa, tus clientes satisfechos dejan su calificación en 10 segundos y atraes más gente.',
    },
  ],
  testimonials: [
    {
      id: 't1',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Negocio en Bogotá',
    },
    {
      id: 't2',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Restaurante / Café',
    },
    {
      id: 't3',
      quote: '{{TESTIMONIO}}',
      author: '{{POR_CONFIRMAR}}',
      business: 'Comercio de barrio',
    },
  ],
  faqs: [
    {
      q: '¿Cuánto se demoran en entregarme mi placa personalizada?',
      a: `Tiempo de producción: ${process.env.NEXT_PUBLIC_PRODUCTION_LEAD_TIME || '3 a 5 días hábiles colombianos'}. Tiempo de envío: en el transcurso de 5 días hábiles colombianos a Bogotá y toda Colombia. Los accesos digitales se activan mucho más rápido.`,
    },
    {
      q: '¿Mis clientes tienen que descargar alguna aplicación para ver mi carta o tarjeta?',
      a: 'No. Solo abren la cámara de su celular, escanean el código QR (o acercan el teléfono si tiene NFC) y ven tu menú o vitrina al instante.',
    },
    {
      q: '¿Entregan factura electrónica por mi compra?',
      a: 'Sí. APONTE S.A.S. (NIT 1001204714-1) emite factura electrónica DIAN por tu compra. Además, con el paquete de Soluciones Colina puedes facturarle a tus propios clientes.',
    },
    {
      q: '¿Cómo funciona el soporte si necesito cambiar un precio o tengo una duda?',
      a: 'Nos escribes directo por WhatsApp al +57 302 769 7935 o al correo GCA@lagrancolinaarquitectos.com y te ayudamos paso a paso.',
    },
  ],
};
