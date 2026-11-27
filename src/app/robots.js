export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/checkout', '/login', '/registro', '/admin', '/prototipo'],
      },
    ],
    sitemap: 'https://lagrancolinaarquitectos.com/sitemap.xml',
    host: 'https://lagrancolinaarquitectos.com',
  };
}
