export type ClothingCategory =
  | 'tops-corsets'
  | 'mini-skirts'
  | 'maxi-skirts'
  | 'handbags'
  | 'hair-clips';

export type CollectionSlug =
  | 'romantic-edit'
  | 'after-hours'
  | 'vintage-daydream'
  | 'playful-collection';

export type ClothingSize = 'XXS' | 'XS' | 'S' | 'M' | 'L' | 'XL' | 'ONE SIZE';

export type GarmentSilhouette =
  | 'corset-gown'
  | 'velvet-blazer'
  | 'pleated-midi'
  | 'y2k-mini'
  | 'ribbon-blouse'
  | 'knit-bolero'
  | 'lace-slip'
  | 'petal-cardigan'
  | 'pearl-bag'
  | 'tiered-skirt'
  | 'velvet-coat'
  | 'ribbon-choker';

export interface GarmentColor {
  name: string;
  hex: string;
  trimHex: string;
  finish: string;
}

export interface Garment {
  id: string;
  name: string;
  category: ClothingCategory;
  collection: CollectionSlug;
  price: number; // Indian Rupees (₹499 – ₹2,000)
  tagline: string;
  description: string;
  fabricNotes: string;
  careNotes: string;
  fitNotes: string;
  badge?: 'New Arrival' | 'Best Seller';
  rating?: number;
  reviewCount?: number;
  featuredRank: number;
  sizes: ClothingSize[];
  colors: GarmentColor[];
  primaryImage: string;
  hoverImage: string;
  imageAlt: string;
  hoverImageAlt: string;
  silhouette: GarmentSilhouette;
  imageFocus?: string;
  studioPlate?: boolean;
}

export interface CollectionMeta {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  seasonTag: string;
  description: string;
  moodNote: string;
  accentBg: string;
  accentText: string;
  image: string;
  imageAlt: string;
}

export interface LookbookSpread {
  id: string;
  issueNumber: string;
  title: string;
  collection: CollectionSlug;
  headline: string;
  editorialCopy: string;
  pullQuote: string;
  photographerNote: string;
  image: string;
  imageAlt: string;
  surfaceBg: string;
  surfaceText: string;
  garmentIds: string[];
}

export interface BagItem {
  id: string;
  productId: string;
  size: ClothingSize;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  colorName: string;
  size: ClothingSize;
}

export type PaymentMethod = 'card' | 'apple_pay' | 'cod';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  size: ClothingSize;
  colorName: string;
  colorHex: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  items: OrderItemSnapshot[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'confirmed';
  createdAtIso: string;
  persistedToCloud: boolean;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
}

export interface JournalArticle {
  id: string;
  issueLabel: string;
  readTime: string;
  publishedDate: string;
  author: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  coverKey?: string;
  coverAlt: string;
  coverCaption: string;
  introParagraphs: string[];
  sections: JournalSection[];
  closingNote: string;
  featuredGarmentIds: string[];
}

export type AppRoute =
  | { view: 'home' }
  | {
      view: 'shop';
      category?: ClothingCategory | 'all';
      collection?: CollectionSlug | 'all';
      labelFilter?: 'all' | 'New Arrival' | 'Best Seller';
    }
  | { view: 'product'; productId: string }
  | { view: 'collections'; focus?: CollectionSlug }
  | { view: 'lookbook' }
  | { view: 'journal'; articleId?: string }
  | { view: 'about' }
  | { view: 'checkout' }
  | { view: 'confirmation'; order: OrderRecord }
  | { view: 'not-found'; requestedPath?: string };
