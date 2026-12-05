export type PageId = 'home' | 'portfolio' | 'about' | 'services' | 'contact';

export interface SocialChannel {
  name: string;
  url: string | null;
  statusNote: string;
}

/**
 * Central studio configuration.
 * Update contact links, social media URLs, slogans, or custom logo path here
 * without modifying any layout or UI components.
 */
export const siteConfig = {
  businessName: 'Deguyguy Graphics',
  ownerName: 'Mohammed Abdul Hakim',
  businessType: 'Independent Graphic Design Studio',
  slogan: 'Affordable • Fast • Creative',
  headline: 'Creative Designs. Powerful Impressions.',
  tagline: 'Bringing Ideas to Life Through Design.',
  heroDescription:
    'From eye-catching flyers to memorable brand identities, we transform ideas into creative designs that make your message stand out.',
  audienceSummary:
    'Serving individuals, businesses, churches, organizations, entrepreneurs, and event organizers.',

  logo: {
    mainText: 'DEGUYGUY',
    subText: 'GRAPHICS',
    // To replace the temporary text-based logo with a custom graphic logo later,
    // set customLogoLightSrc and customLogoDarkSrc to your image paths (e.g. '/assets/logo-light.svg').
    customLogoLightSrc: null as string | null,
    customLogoDarkSrc: null as string | null,
  },

  contact: {
    whatsappDisplay: '+233592046641',
    whatsappNumber: '233592046641',
    whatsappUrl: 'https://wa.me/233592046641',
    email: 'abdulhakimmohammed059@gmail.com',
    emailUrl: 'mailto:abdulhakimmohammed059@gmail.com',
  },

  // Add your real Instagram or TikTok URLs below when ready; null keeps them honestly marked as coming soon.
  socials: [
    {
      name: 'Instagram',
      url: null,
      statusNote: 'Not yet linked',
    },
    {
      name: 'TikTok',
      url: null,
      statusNote: 'Not yet linked',
    },
  ] as SocialChannel[],

  navigation: [
    { id: 'home' as PageId, label: 'Home' },
    { id: 'portfolio' as PageId, label: 'Portfolio' },
    { id: 'about' as PageId, label: 'About' },
    { id: 'services' as PageId, label: 'Services' },
    { id: 'contact' as PageId, label: 'Contact' },
  ],
};

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
