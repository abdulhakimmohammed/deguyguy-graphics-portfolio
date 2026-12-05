export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
}

/**
 * Editable studio services list.
 * No prices are hardcoded — clients request tailored quotations directly.
 */
export const studioServices: ServiceItem[] = [
  {
    id: 'flyer-poster',
    number: '01',
    title: 'Flyer and Poster Design',
    summary:
      'Clear, high-impact flyers and posters built to communicate offers, announcements, and events at a single glance—ready for both print and digital sharing.',
    idealFor: 'Businesses, retail stores, churches, schools, and community announcements',
    deliverables: ['Print-ready high-resolution files', 'Digital sharing formats', 'Custom layout & visual hierarchy'],
  },
  {
    id: 'logo-branding',
    number: '02',
    title: 'Logo Design and Branding',
    summary:
      'Distinctive brand marks and cohesive visual identities designed to give startups, entrepreneurs, and organizations an unmistakable presence.',
    idealFor: 'New ventures, growing businesses, ministries, and personal brands',
    deliverables: ['Primary & secondary logo variations', 'Color palette & typography pairing', 'Versatile light/dark usage files'],
  },
  {
    id: 'business-card',
    number: '03',
    title: 'Business Card Design',
    summary:
      'Clean, memorable business cards structured for instant readability and confident first impressions when meeting clients in person.',
    idealFor: 'Entrepreneurs, professionals, retail owners, and corporate teams',
    deliverables: ['Front & back print-ready layout', 'Bleed & trim setup for print shops', 'Optional QR code integration'],
  },
  {
    id: 'social-media',
    number: '04',
    title: 'Social Media Graphics',
    summary:
      'Scroll-stopping promotional posts, product spotlights, and campaign announcements tailored to the proportions of WhatsApp, Instagram, and Facebook.',
    idealFor: 'Online vendors, gadget shops, fashion brands, and student associations',
    deliverables: ['Platform-sized square or portrait artwork', 'Product & promo layouts', 'Consistent brand styling'],
  },
  {
    id: 'invitation-card',
    number: '05',
    title: 'Invitation Card Design',
    summary:
      'Thoughtfully composed invitation cards for weddings, graduations, naming ceremonies, and formal gatherings—crafted to honor meaningful occasions.',
    idealFor: 'Weddings, graduations, family ceremonies, and formal receptions',
    deliverables: ['Print and digital invite versions', 'Clear schedule & RSVP formatting', 'Custom decorative or editorial framing'],
  },
  {
    id: 'event-promotional',
    number: '06',
    title: 'Event Promotional Materials',
    summary:
      'Coordinated banners, observance posters, program announcements, and countdown graphics that keep audiences informed before and during your event.',
    idealFor: 'Conferences, church programs, graduations, and memorial observances',
    deliverables: ['Main event poster & banner formats', 'Schedule & venue announcement cards', 'Digital and print-ready exports'],
  },
  {
    id: 'general-design',
    number: '07',
    title: 'General Graphic Design Services',
    summary:
      'Flexible creative support for custom banners, storefront signage, labels, certificates, and specialized visual requests tailored to your exact brief.',
    idealFor: 'Custom personal, organizational, and commercial design needs',
    deliverables: ['Custom-dimension artwork', 'Revisions to match your message', 'Direct collaboration from concept to final export'],
  },
];
