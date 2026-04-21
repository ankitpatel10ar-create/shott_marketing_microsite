'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { getTrafficSource } from '@/lib/trafficSource';

interface GoogleAnalyticsProps {
  trackingId: string;
}

export default function GoogleAnalytics({ trackingId }: GoogleAnalyticsProps) {
  useEffect(() => {
    // Set traffic source as custom dimension when GA loads
    if (typeof window !== 'undefined' && window.gtag) {
      const trafficSource = getTrafficSource();
      
      window.gtag('config', trackingId, {
        custom_map: {
          dimension1: 'traffic_source',
          dimension2: 'traffic_medium',
          dimension3: 'traffic_source_name',
        },
        traffic_source: trafficSource.source,
        traffic_medium: trafficSource.medium,
        traffic_source_name: trafficSource.source,
      });
    }
  }, [trackingId]);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${trackingId}', {
            send_page_view: true,
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  );
}

