export interface SanityClientConfig {
  projectId: string;
  dataset: string;
  apiVersion: string;
  useCdn: boolean;
  token?: string;
}

export interface CmsImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
  captionEs?: string;
}

export interface CmsLocalizedText {
  en: string;
  es?: string;
}

export interface CmsLocalizedSlug {
  en: { current: string };
  es?: { current: string };
}

export interface CmsSeoMetadata {
  metaTitle?: string;
  metaTitleEs?: string;
  metaDescription?: string;
  metaDescriptionEs?: string;
  ogImage?: CmsImage;
  keywords?: string[];
}

export interface CmsHomepage {
  heroTitle: string;
  heroTitleEs?: string;
  heroSubtitle?: string;
  heroSubtitleEs?: string;
  heroImage?: CmsImage;
  featuredSectionTitle?: string;
  featuredSectionTitleEs?: string;
  seo?: CmsSeoMetadata;
}

export interface CmsProperty {
  id: string;
  slug: string;
  slugEs?: string;
  title: string;
  titleEs?: string;
  tagline: string;
  taglineEs?: string;
  location: string;
  locationEs?: string;
  region: string;
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  description: string;
  descriptionEs?: string;
  heroImage?: CmsImage;
  gallery?: CmsImage[];
  amenities?: string[];
  featured?: boolean;
}

export interface CmsDestination {
  id: string;
  slug: string;
  slugEs?: string;
  name: string;
  nameEs?: string;
  tagline: string;
  taglineEs?: string;
  description: string;
  descriptionEs?: string;
  image?: CmsImage;
  vibe: string;
  vibeEs?: string;
}

export interface CmsExperience {
  id: string;
  slug?: string;
  title: string;
  titleEs?: string;
  category: string;
  duration: string;
  location: string;
  description: string;
  descriptionEs?: string;
  image?: CmsImage;
  pricePerPerson: number;
}

export interface CmsOffer {
  id: string;
  title: string;
  titleEs?: string;
  discount: string;
  description: string;
  descriptionEs?: string;
  validity: string;
  validityEs?: string;
  code: string;
  image?: CmsImage;
  minNights: number;
  active: boolean;
}

export interface CmsFaq {
  id: string;
  question: string;
  questionEs?: string;
  answer: string;
  answerEs?: string;
  category?: string;
  order?: number;
}

export interface CmsBlogPost {
  id: string;
  slug: string;
  slugEs?: string;
  title: string;
  titleEs?: string;
  excerpt: string;
  excerptEs?: string;
  body: string;
  bodyEs?: string;
  publishedAt: string;
  authorName?: string;
  mainImage?: CmsImage;
  tags?: string[];
  seo?: CmsSeoMetadata;
}

export interface CmsCuratedReview {
  id: string;
  authorName: string;
  location?: string;
  rating: number;
  comment: string;
  commentEs?: string;
  propertyName?: string;
  date?: string;
}

export interface CmsNavItem {
  label: string;
  labelEs?: string;
  path: string;
  order?: number;
}

export interface CmsNavigation {
  headerNav: CmsNavItem[];
  footerNav: CmsNavItem[];
}

export interface ICmsRepository {
  getHomepage(): Promise<CmsHomepage | null>;
  getProperties(): Promise<CmsProperty[]>;
  getPropertyBySlug(slug: string): Promise<CmsProperty | null>;
  getDestinations(): Promise<CmsDestination[]>;
  getExperiences(): Promise<CmsExperience[]>;
  getOffers(): Promise<CmsOffer[]>;
  getFaqs(): Promise<CmsFaq[]>;
  getBlogPosts(): Promise<CmsBlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<CmsBlogPost | null>;
  getCuratedReviews(): Promise<CmsCuratedReview[]>;
  getNavigation(): Promise<CmsNavigation | null>;
}
