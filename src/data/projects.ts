export type CategoryId =
  | 'all'
  | 'flyers-posters'
  | 'logos-branding'
  | 'business-cards'
  | 'social-media'
  | 'invitation-cards'
  | 'other';

export interface PortfolioCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  emptyHint?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  primaryCategory: Exclude<CategoryId, 'all'>;
  categories: Exclude<CategoryId, 'all'>[];
  categoryLabel: string;
  imageSrc: string;
  description: string;
  featuredOnHome?: boolean;
  requestedServiceName: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  { id: 'all', label: 'All Projects', shortLabel: 'All' },
  { id: 'flyers-posters', label: 'Flyers & Posters', shortLabel: 'Flyers & Posters' },
  {
    id: 'logos-branding',
    label: 'Logos & Branding',
    shortLabel: 'Logos & Branding',
    emptyHint:
      'Standalone brand identity and logo showcases are being prepared for this gallery. Contact the studio to view custom branding samples or request a logo design.',
  },
  {
    id: 'business-cards',
    label: 'Business Cards',
    shortLabel: 'Business Cards',
    emptyHint:
      'Business card layouts are available upon direct enquiry while new print samples are prepared for upload. Request a custom card layout tailored to your brand.',
  },
  { id: 'social-media', label: 'Social Media Designs', shortLabel: 'Social Media' },
  { id: 'invitation-cards', label: 'Invitation Cards', shortLabel: 'Invitation Cards' },
  { id: 'other', label: 'Other Projects', shortLabel: 'Other Projects' },
];

/**
 * Add, reorder, or edit portfolio projects here.
 * Every imageSrc references the authentic uploaded graphic design assets in /public/assets/aistudio/.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'living-house-menswear',
    title: 'The Living House — Menswear & Tailoring Poster',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/Untitled_design__2__8389c60c.png',
    description:
      'Commercial fashion poster combining a structured service checklist, product photography, gold typography, and a scannable QR code on a dark luxury backdrop.',
    featuredOnHome: true,
    requestedServiceName: 'Flyer and Poster Design',
  },
  {
    id: 'stravio-brand-identity',
    title: 'Stravio — Brand Identity & Client Acquisition Card',
    primaryCategory: 'logos-branding',
    categories: ['logos-branding', 'business-cards'],
    categoryLabel: 'Logos & Branding',
    imageSrc: '/assets/aistudio/Untitled_design__3__e87f2140.png',
    description:
      'Executive navy-and-gold brand identity layout presenting the custom Stravio wordmark, positioning statement, and four core system pillars.',
    featuredOnHome: true,
    requestedServiceName: 'Logo Design and Branding',
  },
  {
    id: 'anti-supporters-union-logo',
    title: 'Anti Supporters Union — Club Crest Logo',
    primaryCategory: 'logos-branding',
    categories: ['logos-branding'],
    categoryLabel: 'Logos & Branding',
    imageSrc: '/assets/aistudio/Black_Brown_Modern_Concept_Football_Club_Logo_13e3970e.png',
    description:
      'Circular club emblem featuring a crowned owl crest, symmetrical fleur-de-lis details, and rich brown-and-gold typography.',
    requestedServiceName: 'Logo Design and Branding',
  },
  {
    id: 'kelcy-luxury-logo',
    title: 'KELCY — Luxury Brand Logo',
    primaryCategory: 'logos-branding',
    categories: ['logos-branding'],
    categoryLabel: 'Logos & Branding',
    imageSrc: '/assets/aistudio/Black_Gold_Elegant_Luxury_Jewelry_Logo_c66e6b05.png',
    description:
      'Minimalist gold-on-black brand mark combining a soaring bird motif, circular arc framing, and geometric display lettering.',
    requestedServiceName: 'Logo Design and Branding',
  },
  {
    id: 'jummah-mubarak-greeting',
    title: 'Jummah Mubarak — Minimalist Greeting Post',
    primaryCategory: 'social-media',
    categories: ['social-media', 'other'],
    categoryLabel: 'Social Media Designs',
    imageSrc: '/assets/aistudio/Eid_Mubarak_Minimalist_Look_3f26aa08.png',
    description:
      'Minimalist turquoise social media greeting card pairing clean white typography with a black-and-gold lantern and book stand visual.',
    requestedServiceName: 'Social Media Graphics',
  },
  {
    id: 'mr-mrs-narrow-naming',
    title: 'Mr & Mrs Narrow — Baby Naming Ceremony Invitation',
    primaryCategory: 'invitation-cards',
    categories: ['invitation-cards', 'social-media'],
    categoryLabel: 'Invitation Cards',
    imageSrc: '/assets/aistudio/MR_And_MRS_NARROW_bedf6ab2.png',
    description:
      'Soft lavender frosted-glass invitation card featuring circular date typography, venue details, and gentle newborn photography.',
    featuredOnHome: true,
    requestedServiceName: 'Invitation Card Design',
  },
  {
    id: 'kstu-cssa-welcome-december',
    title: 'Welcome December — KsTU CSSA',
    primaryCategory: 'social-media',
    categories: ['social-media', 'flyers-posters'],
    categoryLabel: 'Social Media Designs',
    imageSrc: '/assets/aistudio/december_9c1c50a5.png',
    description:
      'New-month social media poster pairing a deep navy backdrop, bold 3D orange ribbon typography, and clean portrait composition.',
    featuredOnHome: true,
    requestedServiceName: 'Social Media Graphics',
  },
  {
    id: 'quophi-bhaddhest-football-hub',
    title: 'Quophi Bhaddhest Football Hub — Product Promo',
    primaryCategory: 'social-media',
    categories: ['social-media', 'flyers-posters'],
    categoryLabel: 'Social Media Designs',
    imageSrc: '/assets/aistudio/Do_it_Quophi_Bhaddhest_0242763920_Football_Hub_d407440d.png',
    description:
      'Square sports retail graphic highlighting featured football boots, multi-product thumbnails, Kumasi location, and nationwide delivery details.',
    featuredOnHome: true,
    requestedServiceName: 'Social Media Graphics',
  },
  {
    id: 'afobiko-bohye-ba-gold',
    title: 'Afobiko Yaw Dominic — Campaign Poster (Gold Edition)',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters', 'social-media'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/A.K.A_Bohye_Ba_98cd68c2.png',
    description:
      'Dark-emerald and metallic-gold political campaign poster blending subtle pattern textures with bold candidate typography.',
    featuredOnHome: true,
    requestedServiceName: 'Flyer and Poster Design',
  },
  {
    id: 'afobiko-bohye-ba-light',
    title: 'Afobiko Yaw Dominic — Campaign Poster (Light Edition)',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters', 'social-media'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/afobiko_yaw_dominic_a.k.a_bohye_ba_bddfbb33.png',
    description:
      'Clean white-backdrop campaign poster crafted for an Atebubu-Amantin Constituency Deputy Youth Organizer bid with party emblem and motto.',
    requestedServiceName: 'Flyer and Poster Design',
  },
  {
    id: 'biggest-tee-tiedye',
    title: 'Biggest Tee — Tie & Dye Apparel Flyer',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters', 'social-media'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/Chrissy_s_f6123855.png',
    description:
      'Vibrant apparel showcase flyer built around an editorial garment collage, clear product list, location badge, and direct phone contact bar.',
    requestedServiceName: 'Flyer and Poster Design',
  },
  {
    id: 'apple-mall-yusah-prestige',
    title: 'Apple Mall by Yusah Prestige — Gadget Promo',
    primaryCategory: 'social-media',
    categories: ['social-media', 'flyers-posters'],
    categoryLabel: 'Social Media Designs',
    imageSrc: '/assets/aistudio/YUSAH_PRESTIGE__1__7ef27f0f.jpg',
    description:
      'Digital promotional graphic for a consumer electronics retailer highlighting device categories, trade-in services, store address, and hotlines.',
    requestedServiceName: 'Social Media Graphics',
  },
  {
    id: 'sarasteve-5th-graduation',
    title: 'Sarasteve Training Institute — 5th Graduation Ceremony',
    primaryCategory: 'invitation-cards',
    categories: ['invitation-cards', 'other'],
    categoryLabel: 'Invitation Cards',
    imageSrc: '/assets/aistudio/Sarasteve_e3f44709.jpg',
    description:
      'Formal navy-and-gold invitation banner designed for an institute graduation ceremony with clear date, venue, and RSVP typography.',
    requestedServiceName: 'Invitation Card Design',
  },
  {
    id: 'kstu-cssa-welcome-back',
    title: 'Welcome Back to School — KsTU CSSA',
    primaryCategory: 'social-media',
    categories: ['social-media', 'flyers-posters'],
    categoryLabel: 'Social Media Designs',
    imageSrc: '/assets/aistudio/Mohammed_Abdul_Hakim_9d6d43de.png',
    description:
      'Student association welcome-back graphic pairing layered outline display typography, campus crests, and clean portrait composition.',
    requestedServiceName: 'Social Media Graphics',
  },
  {
    id: 'abubakar-rukayya-wedding-fatiha',
    title: 'Abubakar & Rukayya — Wedding Fatiha Invitation',
    primaryCategory: 'invitation-cards',
    categories: ['invitation-cards'],
    categoryLabel: 'Invitation Cards',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.27.32_1d91e786.jpeg',
    description:
      'Ceremonial Wedding Fatiha invitation card framed with crimson geometric accents, gold rule lines, and structured schedule details.',
    requestedServiceName: 'Invitation Card Design',
  },
  {
    id: 'thomas-divini-portrait',
    title: 'Thomas Divini Cold Store — Portrait Poster',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/Thomas_Divini_Cold_Store_Poster_890b5af7.png',
    description:
      'High-visibility retail poster showcasing frozen meat, poultry, and seafood selections alongside bold storefront contact details.',
    requestedServiceName: 'Flyer and Poster Design',
  },
  {
    id: 'thomas-divini-landscape',
    title: 'Thomas Divini Cold Store — Wide Banner',
    primaryCategory: 'flyers-posters',
    categories: ['flyers-posters'],
    categoryLabel: 'Flyers & Posters',
    imageSrc: '/assets/aistudio/thomas_divini_5fb8f162.jpg',
    description:
      'Horizontal commercial banner layout adapted for signage and digital headers with balanced product grid framing.',
    requestedServiceName: 'Event Promotional Materials',
  },
  {
    id: 'mohammed-hawa-wedding',
    title: 'Mohammed & Hawa — Marriage Ceremony Invitation',
    primaryCategory: 'invitation-cards',
    categories: ['invitation-cards', 'social-media'],
    categoryLabel: 'Invitation Cards',
    imageSrc:
      '/assets/aistudio/Copy_of_Pink_and_Green_Traditional_Floral_Wedding_Invitation_Instagram_Post_04f8a85b.png',
    description:
      'Warm floral wedding invitation and social post combining botanical borders, gold ring accents, portrait cutout, and ceremony logistics.',
    requestedServiceName: 'Invitation Card Design',
  },
  {
    id: 'asiedu-keteke-memorial-portrait',
    title: 'Asiedu Keteke — One-Week Observance Poster',
    primaryCategory: 'other',
    categories: ['other', 'flyers-posters'],
    categoryLabel: 'Other Projects',
    imageSrc: '/assets/aistudio/Designer__1__9efe2077.png',
    description:
      'Dignified charcoal-and-gold commemorative poster crafted with classical serif titling, floral framing, and clear observance details.',
    requestedServiceName: 'Event Promotional Materials',
  },
  {
    id: 'asiedu-keteke-arrangement-card',
    title: 'Asiedu Keteke — Funeral Arrangement Announcement',
    primaryCategory: 'other',
    categories: ['other', 'invitation-cards'],
    categoryLabel: 'Other Projects',
    imageSrc: '/assets/aistudio/funeral_arangement_are_as_folows_aa33c8f0.png',
    description:
      'Landscape memorial announcement layout presenting the full three-day funeral schedule, venue, and family invitation cleanly.',
    requestedServiceName: 'Event Promotional Materials',
  },
];
