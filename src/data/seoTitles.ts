import type { AppRoute, ClothingCategory, CollectionSlug } from '../types.ts';
import { getCanonicalOrigin } from './seoConfig.ts';

export type HomeSectionId =
  | 'section-home'
  | 'section-new-arrivals'
  | 'section-collections'
  | 'section-lookbook'
  | 'section-journal'
  | 'section-about';

export const STATIC_SEO_TITLES = {
  home: 'Y2K Fashion & Whimsical Fashion Boutique | Clishq Label',
  homeNewArrivals: 'Y2K Fashion New Arrivals: 2000s Fashion Drop | Clishq',
  homeCollections: 'Y2K Fashion Seasonal Edits: Whimsical Looks | Clishq',
  homeLookbook: 'Y2K Fashion Editorial Zine: 2000s Street Style | Clishq',
  homeJournal: 'Y2K Fashion Journal: 2000s Style & Trends | The Clishq',
  homeAbout: 'Y2K Fashion Atelier Story: Independent Label | Clishq',
  shopAll: 'Y2K Fashion Shop: 2000s Fashion & Denim Clothing | Clishq',
  shopNewArrivals: 'Y2K Fashion New Arrivals Shop: Fresh 2000s Drop | Clishq',
  shopBestSellers: 'Y2K Fashion Best Sellers: Downtown Girl Vibes | Clishq',
  collectionsAll: 'Y2K Fashion Collections: Whimsical 2000s Edits | Clishq',
  lookbook: 'Y2K Fashion Lookbook: 2000s Editorial Styling | Clishq',
  about: 'Y2K Fashion About Us: Whimsical 2000s Brand | Clishq',
  checkout: 'Y2K Fashion Checkout: Complete Your Parcel Bag | Clishq',
  confirmation: 'Y2K Fashion Order Confirmed: Dispatch Ready | Clishq',
  notFound: 'Y2K Fashion Page Not Found (404 Error) | Clishq Label',
} as const;

export const STATIC_SEO_DESCRIPTIONS = {
  home: 'Step into Clishq for playful 2000s fashion, fairy maxi skirts, denim clothing, and star-inspired clothing and accessories. Shop the latest whimsical styles now.',
  homeNewArrivals:
    'Fresh Clishq drops celebrating 2000s fashion with whimsical mesh halters, star denim clothing, and silver hair clips. Explore our newest seasonal pieces today.',
  homeCollections:
    'Browse four curated Clishq chapters mixing whimsical fashion, rockstar gf vibes, and downtown girl vibes across dreamy edits. Discover the collection now.',
  homeLookbook:
    'Flip through the Clishq digital campaign zine styling 2000s fashion, denim clothing, and glossy vintage bags across four visual moods. Explore styles now.',
  homeJournal:
    'Read The Clishq Journal for essays on 2000s fashion, self-expression, and modern Y2K styling tips with denim and chrome. Explore our latest editorial stories.',
  homeAbout:
    'Meet Clishq, an independent label crafting whimsical fashion in chocolate brown, baby pink, and silver with 2000s fashion charm. Discover our story today.',
  shopAll:
    'Browse Clishq halters, denim clothing, fairy maxis, bags, and star-inspired clothing and accessories priced ₹499 to ₹1,999. Shop the full wardrobe today.',
  shopNewArrivals:
    'Shop Clishq new arrivals packed with fresh 2000s fashion, ruffled maxis, and star-inspired clothing and accessories. Claim your favorite latest pieces today.',
  shopBestSellers:
    'Discover fan-favorite Clishq staples loved for downtown girl vibes, rockstar gf vibes, and playful 2000s fashion fits. Shop our most-wanted styles today.',
  collectionsAll:
    'Explore Clishq seasonal chapters from The Romantic Edit to After Hours, blending whimsical fashion with sleek rockstar gf vibes. Discover every look today.',
  lookbook:
    'Tour four Clishq lookbook spreads styled with 2000s fashion silhouettes, star-inspired clothing and accessories, and plush bags. Shop every featured look.',
  about:
    'Learn how Clishq pairs 2000s fashion nostalgia with whimsical fashion in deep chocolate brown, baby pink, and metallic silver. Explore our label story today.',
  checkout:
    'Review your Clishq bag of 2000s fashion finds, whimsical skirts, and star-inspired clothing and accessories before fast parcel dispatch. Complete checkout.',
  confirmation:
    'Your Clishq order of whimsical fashion and 2000s wardrobe staples is confirmed and packed with care. Track dispatch or keep exploring our latest styles.',
  notFound:
    'The requested page could not be found in the Clishq archive. Return home or browse our 2000s fashion shop, collections, and editorial journal now.',
} as const;

export const CATEGORY_SEO_TITLES: Record<ClothingCategory, string> = {
  'tops-corsets': 'Y2K Fashion Halters & Tops: 2000s Fashion Edit | Clishq',
  'mini-skirts': 'Y2K Fashion Denim Clothing & Y2K Mini Skirts | Clishq',
  'maxi-skirts': 'Y2K Fashion Whimsical Fashion Fairy Maxi Skirts | Clishq',
  handbags: 'Y2K Fashion Bags: Downtown Girl Vibes & Studs | Clishq',
  'hair-clips': 'Y2K Fashion Star-Inspired Accessories & Clips | Clishq',
};

export const CATEGORY_SEO_DESCRIPTIONS: Record<ClothingCategory, string> = {
  'tops-corsets':
    'Shop Clishq mesh halters, ruched tops, and pinstripe silhouettes made for downtown girl vibes and 2000s fashion lovers. Explore the latest dreamy tops today.',
  'mini-skirts':
    'Discover low-rise Y2K mini skirts and washed denim clothing with star patches, pleats, and buckles. Shop playful 2000s fashion minis from ₹1,099 today.',
  'maxi-skirts':
    'Float through every room in Clishq whimsical fashion maxi skirts crafted in butterfly mesh, lace-up suede, and crinkle chiffon. Shop fairy silhouettes.',
  handbags:
    'Carry iconic 2000s fashion attitude with Clishq crescent hobos, star-chain bags, and buckled satchels built for downtown girl vibes. Shop new bags today.',
  'hair-clips':
    'Elevate everyday hair with star-inspired clothing and accessories, crystal silver bow clips, and blossom pins starting at ₹499. Shop shiny clips today.',
};

export const COLLECTION_SEO_TITLES: Record<CollectionSlug, string> = {
  'romantic-edit': 'Y2K Fashion Romantic Edit: Whimsical Fashion | Clishq',
  'after-hours': 'Y2K Fashion After Hours: Rockstar Girlfriend Vibes | Clishq',
  'vintage-daydream': 'Y2K Fashion Vintage Daydream: Whimsical Looks | Clishq',
  'playful-collection': 'Y2K Fashion Playful Edit: Star-Inspired Denim | Clishq',
};

export const COLLECTION_SEO_DESCRIPTIONS: Record<CollectionSlug, string> = {
  'romantic-edit':
    'Step into The Romantic Edit featuring crushed rose halters, whimsical fashion chiffon maxis, and silver bow clips. Discover the ethereal collection today.',
  'after-hours':
    'Channel moody rockstar gf vibes in After Hours with beaded plunge halters, buckled minis, and studded star-chain leather bags. Shop evening pieces now.',
  'vintage-daydream':
    'Escape into Vintage Daydream with moss handkerchief halters, butterfly mesh maxis, and nostalgic 2000s fashion textures. Explore secret garden looks now.',
  'playful-collection':
    'Turn heads in The Playful Collection of star-patch denim clothing, fold-over pleated minis, and sparkling rhinestone clips. Shop bright Y2K pieces today.',
};

export const JOURNAL_SEO_TITLES: Record<string, string> = {
  'y2k-revival-why-2000s-never-left':
    'Y2K Fashion Revival: Why Iconic 2000s Fashion Never Left',
  'dress-up-show-up-fashion-as-self-expression':
    'Y2K Fashion & Whimsical Self-Expression Style | Clishq',
  'bringing-back-the-2000s-reimagining-an-iconic-era':
    'Y2K Fashion Guide: Reimagining 2000s Fashion | Clishq',
};

export const JOURNAL_SEO_DESCRIPTIONS: Record<string, string> = {
  'y2k-revival-why-2000s-never-left':
    'Explore why 2000s fashion never faded—from star-patched denim clothing and baby tees to liquid chrome accessories. Read the essay and shop inspired looks.',
  'dress-up-show-up-fashion-as-self-expression':
    'Celebrate everyday dress-up culture, whimsical fashion layering, and fearless personal style in our second journal essay. Read now and explore outfits.',
  'bringing-back-the-2000s-reimagining-an-iconic-era':
    'Learn how to style 2000s fashion today using tailored proportion contrasts, slouch bags, and subtle downtown girl vibes. Read the styling guide and shop.',
};

export const PRODUCT_SEO_TITLES: Record<string, string> = {
  'moss-fairy-halter': 'Y2K Fashion Sylvan Moss Halter · Whimsical Top | Clishq',
  'berry-ruched-halter': 'Y2K Fashion Bramble Ruched Halter · 2000s Look | Clishq',
  'lagoon-paisley-cami': 'Y2K Fashion Twilight Paisley Cami · Downtown Girl Vibes',
  'amber-mesh-halter': 'Y2K Fashion Sienna Paisley O-Ring Halter · Clishq Top',
  'mulberry-beaded-halter': 'Y2K Fashion Mulberry Beaded Halter · 2000s Style | Clishq',
  'nocturne-ring-halter': 'Y2K Fashion Nocturne O-Ring Top · Rockstar Girlfriend Vibes',
  'pinstripe-salon-halter': 'Y2K Fashion Pinstripe Halter · Downtown Girl Vibes | Clishq',
  'star-patch-denim-mini': 'Y2K Fashion Star-Patch Denim Clothing Mini Skirt | Clishq',
  'foldover-pleat-mini': 'Y2K Fashion Fold-Over Pleat Mini · 2000s Fashion | Clishq',
  'obsidian-belted-mini': 'Y2K Fashion Obsidian Mini · Rockstar Girlfriend Vibes',
  'indigo-ring-denim-mini': 'Y2K Fashion Indigo Belted Denim Clothing Mini | Clishq',
  'cargo-buckled-mini': 'Y2K Fashion Cargo Pocket Mini · Downtown Girl Vibes',
  'pearl-shimmer-tiered': 'Y2K Fashion Rose-Pearl Maxi · Whimsical Fashion | Clishq',
  'crimson-paisley-tiered': 'Y2K Fashion Mulberry Tiered Maxi · 2000s Fashion | Clishq',
  'camel-laceup-fairy': 'Y2K Fashion Corset Fairy Skirt · Whimsical Dress | Clishq',
  'monarch-butterfly-maxi': 'Y2K Fashion Monarch Butterfly Maxi · Whimsical Edit | Clishq',
  'forest-botanical-mermaid': 'Y2K Fashion Botanical Mermaid Maxi · Whimsical Style',
  'meadow-handkerchief-maxi': 'Y2K Fashion Meadow Rose Skirt · Whimsical Fashion | Clishq',
  'moss-tie-maxi': 'Y2K Fashion Woodland Moss Draped Maxi Skirt | Clishq',
  'mocha-ruffle-maxi': 'Y2K Fashion Truffle Chiffon Maxi · Whimsical Style | Clishq',
  'mulberry-crescent-hobo': 'Y2K Fashion Mulberry Hobo Bag · Downtown Girl Vibes',
  'midnight-star-chain-bag': 'Y2K Fashion Star-Chain Bag · Rockstar Girlfriend Vibes',
  'olive-multi-pocket-bag': 'Y2K Fashion Olive Pocket Bag · 2000s Fashion Tote | Clishq',
  'twilight-twin-pocket-satchel': 'Y2K Fashion Twin-Buckle Satchel · Downtown Girl Vibes',
  'silver-bow-barrette-set': 'Y2K Fashion Silver Bow Clips · Whimsical Hair | Clishq',
  'starlight-rhinestone-clips': 'Y2K Fashion Star-Inspired Clothing and Accessories Clips',
  'blossom-charm-snap-clips': 'Y2K Fashion Blossom Snap Pins · Playful Hair Clips | Clishq',
};

export const PRODUCT_SEO_DESCRIPTIONS: Record<string, string> = {
  'moss-fairy-halter':
    'Float through sunlit days in the Sylvan Moss Handkerchief Halter with airy botanical mesh and 2000s fashion flair. Shop whimsical fashion tops at Clishq.',
  'berry-ruched-halter':
    'Embrace whimsical fashion in the Bramble Ruched Bust Halter with soft berry-rose gathers and a romantic knot tie. Explore this Clishq bestseller today.',
  'lagoon-paisley-cami':
    'Bring effortless downtown girl vibes in the Twilight Paisley Asymmetrical Cami with teal mesh and handkerchief points. Shop this dreamy 2000s piece now.',
  'amber-mesh-halter':
    'Channel nostalgic 2000s fashion in the Sienna Paisley O-Ring Halter featuring warm sepia chiffon and beaded neck ties. Explore late-90s beauty at Clishq.',
  'mulberry-beaded-halter':
    'Own the night with rockstar gf vibes in the Mulberry Beaded Plunge Halter finished in deep wine georgette and glass beads. Shop evening Clishq styles.',
  'nocturne-ring-halter':
    'Serve sharp rockstar gf vibes in the Nocturne O-Ring Graphic Halter with brass ring hardware and a pointed shark-bite hem. Shop bold Y2K halters today.',
  'pinstripe-salon-halter':
    'Refine crisp downtown girl vibes in the Midnight Pinstripe Halter Top combining 2000s fashion suiting with subtle waist shirring. Shop tailored pieces.',
  'star-patch-denim-mini':
    'Stand out in washed denim clothing with the Constellation Star-Patch Denim Mini featuring raw-edge indigo star appliqués. Shop Clishq Y2K pieces today.',
  'foldover-pleat-mini':
    'Pair sporty sweetness with 2000s fashion in the Ivory Fold-Over Pleated Mini featuring ribbed waistbands and twin buckles. Shop this playful piece now.',
  'obsidian-belted-mini':
    'Step out with edgy rockstar gf vibes in the Obsidian Buckled Micro Mini crafted in dark cotton twill with grommets. Shop Clishq nightlife minis today.',
  'indigo-ring-denim-mini':
    'Upgrade your denim clothing rotation with the Indigo O-Ring Belted Denim Mini featuring brass hardware and patch pockets. Shop classic Y2K styles now.',
  'cargo-buckled-mini':
    'Style effortless downtown girl vibes in the Velvet-Black Cargo Pocket Mini with utility flaps, built-in shorts, and silver buckle. Shop new minis now.',
  'pearl-shimmer-tiered':
    'Drift into whimsical fashion with the Rose-Pearl Shimmer Tiered Maxi spun from pearlescent organza chiffon and cascading ruffles. Shop dreamy skirts now.',
  'crimson-paisley-tiered':
    'Twirl in nostalgic 2000s fashion with the Mulberry Paisley Tiered Maxi crafted from airy crinkle silk-feel chiffon tiers. Discover romantic Clishq skirts.',
  'camel-laceup-fairy':
    'Step into fairytale whimsical fashion wearing the Corset-Laced Fairy Flounce Skirt with suede hip yoke and flowing godets. Shop enchanting silhouettes.',
  'monarch-butterfly-maxi':
    'Embrace 90s whimsical fashion in the Monarch Mesh Mermaid Maxi featuring sheer butterfly prints and a fluted hem. Shop this Clishq favorite piece today.',
  'forest-botanical-mermaid':
    'Stroll through whimsical fashion gardens in the Forest Botanical Mermaid Skirt spun from moss floral tulle with soft flare. Explore fairycore pieces now.',
  'meadow-handkerchief-maxi':
    'Breeze through warm afternoons in whimsical fashion with the Meadow Rose Handkerchief Skirt in sunlit sage georgette. Shop flowing Clishq maxis today.',
  'moss-tie-maxi':
    'Wrap yourself in effortless 2000s fashion with the Woodland Moss Draped Maxi Skirt featuring an adjustable sash and slit flutter. Explore Clishq styles.',
  'mocha-ruffle-maxi':
    'Channel ethereal whimsical fashion in the Truffle Tiered Chiffon Maxi finished with woodland ruffles and lettuce-hem tulle. Shop storybook skirts today.',
  'mulberry-crescent-hobo':
    'Complete downtown girl vibes with the Mulberry Leather Crescent Hobo featuring slouchy pebbled leatherette and silver buckles. Shop everyday Clishq bags.',
  'midnight-star-chain-bag':
    'Bring unmistakable rockstar gf vibes with the Midnight Star-Chain Shoulder Bag draped in silver charms and studded eyelets. Shop Y2K statement bags now.',
  'olive-multi-pocket-bag':
    'Carry relaxed 2000s fashion utility in the Sage-Olive Utility Pocket Hobo with floral snap hardware and roomy pockets. Explore nostalgic Clishq totes today.',
  'twilight-twin-pocket-satchel':
    'Nail retro downtown girl vibes with the Twilight Twin-Buckle Satchel crafted in glazed navy vegan leather with O-ring straps. Shop vintage Y2K bags now.',
  'silver-bow-barrette-set':
    'Add sparkle with star-inspired clothing and accessories like the Silver Satin-Finish Bow Clip Duo accented in rose crystal. Shop Clishq hair clips now.',
  'starlight-rhinestone-clips':
    'Shine bright with star-inspired clothing and accessories in the Starlight Rhinestone Hair Pin Set of celestial silver stars. Shop best-selling clips now.',
  'blossom-charm-snap-clips':
    'Complete whimsical fashion hairstyles with Filigree Blossom & Bow Snap Pins crafted in polished silver-tone alloy and glitter. Shop 2000s hair pins now.',
};

export function getSeoTitleForHomeSection(sectionId: HomeSectionId): string {
  switch (sectionId) {
    case 'section-new-arrivals':
      return STATIC_SEO_TITLES.homeNewArrivals;
    case 'section-collections':
      return STATIC_SEO_TITLES.homeCollections;
    case 'section-lookbook':
      return STATIC_SEO_TITLES.homeLookbook;
    case 'section-journal':
      return STATIC_SEO_TITLES.homeJournal;
    case 'section-about':
      return STATIC_SEO_TITLES.homeAbout;
    case 'section-home':
    default:
      return STATIC_SEO_TITLES.home;
  }
}

export function getSeoDescriptionForHomeSection(sectionId: HomeSectionId): string {
  switch (sectionId) {
    case 'section-new-arrivals':
      return STATIC_SEO_DESCRIPTIONS.homeNewArrivals;
    case 'section-collections':
      return STATIC_SEO_DESCRIPTIONS.homeCollections;
    case 'section-lookbook':
      return STATIC_SEO_DESCRIPTIONS.homeLookbook;
    case 'section-journal':
      return STATIC_SEO_DESCRIPTIONS.homeJournal;
    case 'section-about':
      return STATIC_SEO_DESCRIPTIONS.homeAbout;
    case 'section-home':
    default:
      return STATIC_SEO_DESCRIPTIONS.home;
  }
}

export function getSeoTitleForShopFilters(
  category: ClothingCategory | 'all' = 'all',
  collection: CollectionSlug | 'all' = 'all',
  labelFilter: 'all' | 'New Arrival' | 'Best Seller' = 'all',
): string {
  if (labelFilter === 'New Arrival') return STATIC_SEO_TITLES.shopNewArrivals;
  if (labelFilter === 'Best Seller') return STATIC_SEO_TITLES.shopBestSellers;
  if (category !== 'all') return CATEGORY_SEO_TITLES[category];
  if (collection !== 'all') return COLLECTION_SEO_TITLES[collection];
  return STATIC_SEO_TITLES.shopAll;
}

export function getSeoDescriptionForShopFilters(
  category: ClothingCategory | 'all' = 'all',
  collection: CollectionSlug | 'all' = 'all',
  labelFilter: 'all' | 'New Arrival' | 'Best Seller' = 'all',
): string {
  if (labelFilter === 'New Arrival') return STATIC_SEO_DESCRIPTIONS.shopNewArrivals;
  if (labelFilter === 'Best Seller') return STATIC_SEO_DESCRIPTIONS.shopBestSellers;
  if (category !== 'all') return CATEGORY_SEO_DESCRIPTIONS[category];
  if (collection !== 'all') return COLLECTION_SEO_DESCRIPTIONS[collection];
  return STATIC_SEO_DESCRIPTIONS.shopAll;
}

export function getSeoTitleForCollection(slug: CollectionSlug | 'all' = 'all'): string {
  if (slug !== 'all') return COLLECTION_SEO_TITLES[slug];
  return STATIC_SEO_TITLES.collectionsAll;
}

export function getSeoDescriptionForCollection(slug: CollectionSlug | 'all' = 'all'): string {
  if (slug !== 'all') return COLLECTION_SEO_DESCRIPTIONS[slug];
  return STATIC_SEO_DESCRIPTIONS.collectionsAll;
}

export function getSeoTitleForRoute(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return STATIC_SEO_TITLES.home;
    case 'shop':
      return getSeoTitleForShopFilters(
        route.category || 'all',
        route.collection || 'all',
        route.labelFilter || 'all',
      );
    case 'product':
      return PRODUCT_SEO_TITLES[route.productId] || STATIC_SEO_TITLES.shopAll;
    case 'collections':
      return getSeoTitleForCollection(route.focus || 'all');
    case 'lookbook':
      return STATIC_SEO_TITLES.lookbook;
    case 'journal':
      return route.articleId && JOURNAL_SEO_TITLES[route.articleId]
        ? JOURNAL_SEO_TITLES[route.articleId]
        : STATIC_SEO_TITLES.homeJournal;
    case 'about':
      return STATIC_SEO_TITLES.about;
    case 'checkout':
      return STATIC_SEO_TITLES.checkout;
    case 'confirmation':
      return STATIC_SEO_TITLES.confirmation;
    case 'not-found':
      return STATIC_SEO_TITLES.notFound;
    default:
      return STATIC_SEO_TITLES.home;
  }
}

export function getSeoDescriptionForRoute(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return STATIC_SEO_DESCRIPTIONS.home;
    case 'shop':
      return getSeoDescriptionForShopFilters(
        route.category || 'all',
        route.collection || 'all',
        route.labelFilter || 'all',
      );
    case 'product':
      return PRODUCT_SEO_DESCRIPTIONS[route.productId] || STATIC_SEO_DESCRIPTIONS.shopAll;
    case 'collections':
      return getSeoDescriptionForCollection(route.focus || 'all');
    case 'lookbook':
      return STATIC_SEO_DESCRIPTIONS.lookbook;
    case 'journal':
      return route.articleId && JOURNAL_SEO_DESCRIPTIONS[route.articleId]
        ? JOURNAL_SEO_DESCRIPTIONS[route.articleId]
        : STATIC_SEO_DESCRIPTIONS.homeJournal;
    case 'about':
      return STATIC_SEO_DESCRIPTIONS.about;
    case 'checkout':
      return STATIC_SEO_DESCRIPTIONS.checkout;
    case 'confirmation':
      return STATIC_SEO_DESCRIPTIONS.confirmation;
    case 'not-found':
      return STATIC_SEO_DESCRIPTIONS.notFound;
    default:
      return STATIC_SEO_DESCRIPTIONS.home;
  }
}

function upsertMetaTag(
  selector: string,
  attrName: 'property' | 'name',
  attrVal: string,
  content: string,
): void {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applySeoTitle(title: string): void {
  if (typeof document === 'undefined') return;
  document.title = title;
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
}

export function applySeoDescription(description: string): void {
  if (typeof document === 'undefined') return;
  upsertMetaTag('meta[name="description"]', 'name', 'description', description);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
}

export function isIndexableRoute(route: AppRoute): boolean {
  return route.view !== 'checkout' && route.view !== 'confirmation' && route.view !== 'not-found';
}

export function applyCanonicalUrl(canonicalPath?: string, indexable = true): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const existingCanonicals = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  );

  if (!indexable) {
    existingCanonicals.forEach((el) => el.remove());
    upsertMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
    return;
  }

  upsertMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');

  const origin = getCanonicalOrigin();
  const rawPath = canonicalPath ?? window.location.pathname;
  const normalizedPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  const canonicalUrl = `${origin}${normalizedPath}`;

  // Ensure strictly a single canonical tag exists
  let linkEl = existingCanonicals[0];
  existingCanonicals.slice(1).forEach((dup) => dup.remove());
  if (!linkEl) {
    linkEl = document.createElement('link');
    linkEl.rel = 'canonical';
    document.head.appendChild(linkEl);
  }
  linkEl.href = canonicalUrl;
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
}

export function applySeoMetadata(
  title: string,
  description: string,
  options?: { canonicalPath?: string; indexable?: boolean },
): void {
  applySeoTitle(title);
  applySeoDescription(description);
  applyCanonicalUrl(options?.canonicalPath, options?.indexable ?? true);
}
