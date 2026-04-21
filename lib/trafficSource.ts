// Traffic source tracking utility

export interface TrafficSource {
  source: string;
  medium: string;
  campaign?: string;
  term?: string;
  content?: string;
  referrer?: string;
}

/**
 * Get traffic source from URL parameters and referrer
 */
export function getTrafficSource(): TrafficSource {
  if (typeof window === 'undefined') {
    return { source: 'direct', medium: 'none' };
  }

  const urlParams = new URLSearchParams(window.location.search);
  
  // Get UTM parameters
  const utmSource = urlParams.get('utm_source');
  const utmMedium = urlParams.get('utm_medium');
  const utmCampaign = urlParams.get('utm_campaign');
  const utmTerm = urlParams.get('utm_term');
  const utmContent = urlParams.get('utm_content');

  // Get referrer
  const referrer = document.referrer || '';

  // Determine source and medium
  let source = 'direct';
  let medium = 'none';

  if (utmSource && utmMedium) {
    // UTM parameters present
    source = utmSource.toLowerCase();
    medium = utmMedium.toLowerCase();
  } else if (referrer) {
    // Parse referrer to determine source
    try {
      const referrerUrl = new URL(referrer);
      const hostname = referrerUrl.hostname.toLowerCase();

      // Social media sources
      if (hostname.includes('instagram.com')) {
        source = 'instagram';
        medium = 'social';
      } else if (hostname.includes('facebook.com') || hostname.includes('fb.com')) {
        source = 'facebook';
        medium = 'social';
      } else if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
        source = 'twitter';
        medium = 'social';
      } else if (hostname.includes('linkedin.com')) {
        source = 'linkedin';
        medium = 'social';
      } else if (hostname.includes('whatsapp.com') || hostname.includes('wa.me')) {
        source = 'whatsapp';
        medium = 'social';
      } else if (hostname.includes('youtube.com') || hostname.includes('youtu.be')) {
        source = 'youtube';
        medium = 'social';
      } else if (hostname.includes('google.com') || hostname.includes('google.co')) {
        source = 'google';
        medium = 'organic';
      } else if (hostname.includes('bing.com')) {
        source = 'bing';
        medium = 'organic';
      } else if (hostname.includes('yahoo.com')) {
        source = 'yahoo';
        medium = 'organic';
      } else if (hostname.includes('shott.in') || hostname.includes('get1000free.shott.in')) {
        source = 'shott';
        medium = 'internal';
      } else {
        source = hostname.replace('www.', '');
        medium = 'referral';
      }
    } catch (e) {
      // Invalid referrer URL, treat as direct
      source = 'direct';
      medium = 'none';
    }
  }

  return {
    source,
    medium,
    campaign: utmCampaign || undefined,
    term: utmTerm || undefined,
    content: utmContent || undefined,
    referrer: referrer || undefined,
  };
}

/**
 * Get readable source name
 */
export function getSourceName(source: string): string {
  const sourceMap: { [key: string]: string } = {
    instagram: 'Instagram',
    facebook: 'Facebook',
    twitter: 'Twitter',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    youtube: 'YouTube',
    google: 'Google',
    bing: 'Bing',
    yahoo: 'Yahoo',
    direct: 'Direct',
    shott: 'Shott Website',
  };

  return sourceMap[source.toLowerCase()] || source;
}

