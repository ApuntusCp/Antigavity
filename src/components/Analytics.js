'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

export default function Analytics() {
  const [consented, setConsented] = useState(false);

  const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;
  const GA_TRACKING_ID_2 = process.env.NEXT_PUBLIC_GA_ID_2;
  const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;

  useEffect(() => {
    const check = () => {
      try {
        setConsented(localStorage.getItem('gca_cookie_consent') === 'accepted');
      } catch {
        setConsented(false);
      }
    };
    check();
    window.addEventListener('gca-consent-updated', check);
    return () => window.removeEventListener('gca-consent-updated', check);
  }, []);

  if (!consented) return null;

  return (
    <>
      {GA_TRACKING_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_TRACKING_ID}');
              ${GA_TRACKING_ID_2 ? `gtag('config', '${GA_TRACKING_ID_2}');` : ''}
            `}
          </Script>
        </>
      )}

      {FB_PIXEL_ID && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
