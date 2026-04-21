// Google Analytics event tracking utility

import { getTrafficSource, getSourceName } from './trafficSource';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export const trackEvent = (
  eventName: string,
  eventParams?: {
    [key: string]: any;
  }
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    // Add traffic source to all events
    const trafficSource = getTrafficSource();
    const enrichedParams = {
      ...eventParams,
      traffic_source: trafficSource.source,
      traffic_medium: trafficSource.medium,
      traffic_source_name: getSourceName(trafficSource.source),
      ...(trafficSource.campaign && { campaign: trafficSource.campaign }),
      ...(trafficSource.term && { term: trafficSource.term }),
      ...(trafficSource.content && { content: trafficSource.content }),
    };
    
    // Set user properties if location is in params
    if (eventParams?.location) {
      window.gtag('set', 'user_properties', {
        location: eventParams.location,
        traffic_source: trafficSource.source,
        traffic_source_name: getSourceName(trafficSource.source),
        traffic_medium: trafficSource.medium,
      });
    }
    
    window.gtag('event', eventName, enrichedParams);
  }
};

/**
 * Track page view with traffic source
 */
export const trackPageView = (location: string, path?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    const trafficSource = getTrafficSource();
    
    // Set user properties (persist across sessions)
    window.gtag('set', 'user_properties', {
      location: location,
      traffic_source: trafficSource.source,
      traffic_source_name: getSourceName(trafficSource.source),
      traffic_medium: trafficSource.medium,
    });
    
    window.gtag('event', 'page_view', {
      page_path: path || window.location.pathname,
      page_location: window.location.href,
      location: location,
      traffic_source: trafficSource.source,
      traffic_medium: trafficSource.medium,
      traffic_source_name: getSourceName(trafficSource.source),
      ...(trafficSource.campaign && { campaign: trafficSource.campaign }),
      ...(trafficSource.referrer && { referrer: trafficSource.referrer }),
    });
  }
};

// Specific event tracking functions
export const trackFormFilled = (location: string) => {
  trackEvent('form_filled', {
    location: location,
    event_category: 'engagement',
    event_label: 'Form Details Entered',
  });
};

export const trackFormSubmitted = (location: string) => {
  trackEvent('form_submitted', {
    location: location,
    event_category: 'conversion',
    event_label: 'OTP Requested',
  });
};

export const trackFormCompleted = (location: string, couponCode?: string) => {
  trackEvent('form_completed', {
    location: location,
    coupon_code: couponCode,
    event_category: 'conversion',
    event_label: 'Registration Successful',
  });
};

export const trackOTPVerified = (location: string) => {
  trackEvent('otp_verified', {
    location: location,
    event_category: 'conversion',
    event_label: 'OTP Verified',
  });
};

export const trackResendOTP = (location: string) => {
  trackEvent('otp_resend', {
    location: location,
    event_category: 'engagement',
    event_label: 'OTP Resent',
  });
};

/**
 * Track success page view
 */
export const trackSuccess = (location: string, couponCode?: string) => {
  trackEvent('success', {
    location: location,
    coupon_code: couponCode,
    event_category: 'conversion',
    event_label: 'Success Page Viewed',
    value: 1000, // Value of the coupon
  });
};

