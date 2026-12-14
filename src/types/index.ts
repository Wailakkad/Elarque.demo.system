export type Language = 'fr' | 'ar';

export type LocalizedText = {
  fr: string;
  ar: string;
};

export type TransactionType = 'buy' | 'rent';

export type PropertyCategory = 'apartment' | 'villa' | 'house' | 'land';

export type ArchitecturalPlateType =
  | 'villa-garden'
  | 'residence'
  | 'urban-loft'
  | 'courtyard-villa'
  | 'estate-domain';

export interface PropertyMediaSlide {
  kind: 'photo' | 'plate';
  src?: string;
  plateType?: ArchitecturalPlateType;
  caption: LocalizedText;
  orientation?: string;
  referenceCode?: string;
}

export interface Property {
  id: string;
  slug: string;
  clientSlug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  editorialTag?: LocalizedText;
  location: LocalizedText;
  city: LocalizedText;
  district: LocalizedText;
  priceMAD: number;
  priceSuffix?: LocalizedText;
  transactionType: TransactionType;
  propertyType: PropertyCategory;
  typeLabel: LocalizedText;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  landSqm?: number;
  primaryMedia: PropertyMediaSlide;
  gallery: PropertyMediaSlide[];
  description: LocalizedText;
  neighborhoodNote: LocalizedText;
  features: {
    fr: string[];
    ar: string[];
  };
  yearBuilt?: number;
  reference: string;
}

export interface ClientColors {
  primary: string;
  primaryText: string;
  secondary: string;
  surface: string;
  surfaceMuted: string;
  accent: string;
  accentText: string;
  text: string;
  textMuted: string;
  border: string;
}

export interface ClientTypography {
  displayFont: string;
  bodyFont: string;
  arabicFont: string;
}

export interface ClientStat {
  value: string;
  label: LocalizedText;
}

export interface ClientAdvantage {
  id: string;
  icon: 'compass' | 'shield' | 'key' | 'landmark';
  title: LocalizedText;
  description: LocalizedText;
}

export interface ClientCategoryShowcase {
  id: string;
  filterType: 'all' | PropertyCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  countLabel: LocalizedText;
}

export interface ClientProcessStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ClientTestimonial {
  quote: LocalizedText;
  author: LocalizedText;
  context: LocalizedText;
}

export interface ClientConfig {
  slug: string;
  name: string;
  arabicName: string;
  logoStyle: 'atlas' | 'prestige' | 'zannane' | 'alamani' | 'sun' | 'capital' | 'city' | 'akaria' | 'vip';
  heroStyle: 'editorial-split' | 'cinematic';
  heroCollectionLabel: LocalizedText;
  city: LocalizedText;
  country: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  colors: ClientColors;
  typography: ClientTypography;
  heroImage: string;
  heroImageAlt: LocalizedText;
  heroHeadline: LocalizedText;
  heroHeadlineAccent: LocalizedText;
  heroDescription: LocalizedText;
  heroPrimaryCta: LocalizedText;
  heroSecondaryCta: LocalizedText;
  phone: string;
  whatsapp: string;
  email: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  socialLinks: {
    instagram: string;
    linkedin: string;
    facebook: string;
  };
  brandIntro: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    lead: LocalizedText;
    body: LocalizedText;
    mainImage: string;
    secondaryImage: string;
    ctaLabel: LocalizedText;
  };
  categoriesTitle: LocalizedText;
  categoriesSubtitle: LocalizedText;
  categories: ClientCategoryShowcase[];
  signatureTitle: LocalizedText;
  signatureSubtitle: LocalizedText;
  signatureSlugs: string[];
  about: {
    title: LocalizedText;
    lead: LocalizedText;
    body: LocalizedText;
    values: {
      fr: string[];
      ar: string[];
    };
    stats: ClientStat[];
    demoDisclaimer: LocalizedText;
  };
  advantagesTitle: LocalizedText;
  advantagesSubtitle: LocalizedText;
  advantages: ClientAdvantage[];
  lifestyle: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    lead: LocalizedText;
    mainImage: string;
    secondaryImage: string;
    highlights: {
      title: LocalizedText;
      description: LocalizedText;
    }[];
  };
  process: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    lead: LocalizedText;
    steps: ClientProcessStep[];
  };
  testimonials: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    demoNote: LocalizedText;
    items: ClientTestimonial[];
  };
  closingCta: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    description: LocalizedText;
    image: string;
  };
  properties: Property[];
}

export interface PropertySearchFilter {
  transactionType: 'all' | TransactionType;
  propertyType: 'all' | PropertyCategory;
  city: string;
  minPrice: string;
  maxPrice: string;
}
