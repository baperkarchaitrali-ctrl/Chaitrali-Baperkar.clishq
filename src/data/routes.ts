import type { AppRoute, ClothingCategory, CollectionSlug } from '../types.ts';

export const CATEGORY_PATH_BY_SLUG: Record<ClothingCategory, string> = {
  'tops-corsets': '/y2k-tops',
  'mini-skirts': '/y2k-denim-mini-skirts',
  'maxi-skirts': '/whimsical-maxi-skirts',
  handbags: '/y2k-vintage-handbags',
  'hair-clips': '/star-hair-clips',
};

export const CATEGORY_BY_SLUG_SEGMENT: Record<string, ClothingCategory> = {
  'y2k-tops': 'tops-corsets',
  'y2k-denim-mini-skirts': 'mini-skirts',
  'whimsical-maxi-skirts': 'maxi-skirts',
  'y2k-vintage-handbags': 'handbags',
  'star-hair-clips': 'hair-clips',
};

export const JOURNAL_PATH_BY_ID: Record<string, string> = {
  'y2k-revival-why-2000s-never-left': '/y2k-fashion-revival',
  'dress-up-show-up-fashion-as-self-expression': '/fashion-self-expression',
  'bringing-back-the-2000s-reimagining-an-iconic-era': '/2000s-fashion-guide',
};

export const JOURNAL_ID_BY_SLUG: Record<string, string> = {
  'y2k-fashion-revival': 'y2k-revival-why-2000s-never-left',
  'fashion-self-expression': 'dress-up-show-up-fashion-as-self-expression',
  '2000s-fashion-guide': 'bringing-back-the-2000s-reimagining-an-iconic-era',
};

export const PRODUCT_SLUG_BY_ID: Record<string, string> = {
  'moss-fairy-halter': 'sylvan-moss-handkerchief-halter',
  'berry-ruched-halter': 'bramble-ruched-bust-halter',
  'lagoon-paisley-cami': 'twilight-paisley-asymmetrical-cami',
  'amber-mesh-halter': 'sienna-paisley-o-ring-halter',
  'mulberry-beaded-halter': 'mulberry-beaded-plunge-halter',
  'nocturne-ring-halter': 'nocturne-o-ring-graphic-halter',
  'pinstripe-salon-halter': 'midnight-pinstripe-halter-top',
  'star-patch-denim-mini': 'constellation-star-patch-denim-mini',
  'foldover-pleat-mini': 'ivory-fold-over-pleated-mini',
  'obsidian-belted-mini': 'obsidian-buckled-micro-mini',
  'indigo-ring-denim-mini': 'indigo-o-ring-belted-denim-mini',
  'cargo-buckled-mini': 'velvet-black-cargo-pocket-mini',
  'pearl-shimmer-tiered': 'rose-pearl-shimmer-tiered-maxi',
  'crimson-paisley-tiered': 'mulberry-paisley-tiered-maxi',
  'camel-laceup-fairy': 'corset-laced-fairy-flounce-skirt',
  'monarch-butterfly-maxi': 'monarch-mesh-mermaid-maxi',
  'forest-botanical-mermaid': 'forest-botanical-mermaid-skirt',
  'meadow-handkerchief-maxi': 'meadow-rose-handkerchief-skirt',
  'moss-tie-maxi': 'woodland-moss-draped-maxi-skirt',
  'mocha-ruffle-maxi': 'truffle-tiered-chiffon-maxi',
  'mulberry-crescent-hobo': 'mulberry-leather-crescent-hobo',
  'midnight-star-chain-bag': 'midnight-star-chain-shoulder-bag',
  'olive-multi-pocket-bag': 'sage-olive-utility-pocket-hobo',
  'twilight-twin-pocket-satchel': 'twilight-twin-buckle-satchel',
  'silver-bow-barrette-set': 'silver-satin-finish-bow-clip-duo',
  'starlight-rhinestone-clips': 'starlight-rhinestone-hair-pin-set',
  'blossom-charm-snap-clips': 'filigree-blossom-bow-snap-pins',
};

export const PRODUCT_ID_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(PRODUCT_SLUG_BY_ID).map(([id, slug]) => [slug, id]),
);

const COLLECTION_SLUGS: CollectionSlug[] = [
  'romantic-edit',
  'after-hours',
  'vintage-daydream',
  'playful-collection',
];

const LEGACY_REDIRECT_ROUTES: Record<string, AppRoute> = {
  // Homepage redirects
  '/home': { view: 'home' },
  '/index': { view: 'home' },
  '/index.html': { view: 'home' },

  // Shop & Filters redirects
  '/shop': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/store': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/wardrobe': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/products': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/catalog': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/shop/all': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
  '/shop/new-arrivals': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'New Arrival' },
  '/new': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'New Arrival' },
  '/arrivals': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'New Arrival' },
  '/shop/best-sellers': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'Best Seller' },
  '/bestsellers': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'Best Seller' },

  // Legacy category URLs
  '/tops-corsets': { view: 'shop', category: 'tops-corsets', collection: 'all', labelFilter: 'all' },
  '/shop/tops-corsets': { view: 'shop', category: 'tops-corsets', collection: 'all', labelFilter: 'all' },
  '/tops': { view: 'shop', category: 'tops-corsets', collection: 'all', labelFilter: 'all' },
  '/halters': { view: 'shop', category: 'tops-corsets', collection: 'all', labelFilter: 'all' },
  '/mini-skirts': { view: 'shop', category: 'mini-skirts', collection: 'all', labelFilter: 'all' },
  '/shop/mini-skirts': { view: 'shop', category: 'mini-skirts', collection: 'all', labelFilter: 'all' },
  '/skirts': { view: 'shop', category: 'mini-skirts', collection: 'all', labelFilter: 'all' },
  '/maxi-skirts': { view: 'shop', category: 'maxi-skirts', collection: 'all', labelFilter: 'all' },
  '/shop/maxi-skirts': { view: 'shop', category: 'maxi-skirts', collection: 'all', labelFilter: 'all' },
  '/fairy-skirts': { view: 'shop', category: 'maxi-skirts', collection: 'all', labelFilter: 'all' },
  '/handbags': { view: 'shop', category: 'handbags', collection: 'all', labelFilter: 'all' },
  '/shop/handbags': { view: 'shop', category: 'handbags', collection: 'all', labelFilter: 'all' },
  '/bags': { view: 'shop', category: 'handbags', collection: 'all', labelFilter: 'all' },
  '/hair-clips': { view: 'shop', category: 'hair-clips', collection: 'all', labelFilter: 'all' },
  '/shop/hair-clips': { view: 'shop', category: 'hair-clips', collection: 'all', labelFilter: 'all' },
  '/accessories': { view: 'shop', category: 'hair-clips', collection: 'all', labelFilter: 'all' },

  // Collections redirects
  '/collections': { view: 'collections' },
  '/collection': { view: 'collections' },

  // Lookbook redirects
  '/lookbook': { view: 'lookbook' },
  '/zine': { view: 'lookbook' },

  // About redirects
  '/about': { view: 'about' },
  '/about-us': { view: 'about' },
  '/our-story': { view: 'about' },

  // Journal & Blog redirects
  '/journal': { view: 'journal' },
  '/blog': { view: 'journal' },
  '/the-clishq-journal': { view: 'journal' },
  '/journal/y2k-revival-why-2000s-never-left': { view: 'journal', articleId: 'y2k-revival-why-2000s-never-left' },
  '/blog/y2k-revival-why-2000s-never-left': { view: 'journal', articleId: 'y2k-revival-why-2000s-never-left' },
  '/y2k-revival-why-2000s-never-left': { view: 'journal', articleId: 'y2k-revival-why-2000s-never-left' },
  '/blog-1': { view: 'journal', articleId: 'y2k-revival-why-2000s-never-left' },
  '/journal/1': { view: 'journal', articleId: 'y2k-revival-why-2000s-never-left' },
  '/journal/dress-up-show-up-fashion-as-self-expression': { view: 'journal', articleId: 'dress-up-show-up-fashion-as-self-expression' },
  '/blog/dress-up-show-up-fashion-as-self-expression': { view: 'journal', articleId: 'dress-up-show-up-fashion-as-self-expression' },
  '/dress-up-show-up-fashion-as-self-expression': { view: 'journal', articleId: 'dress-up-show-up-fashion-as-self-expression' },
  '/blog-2': { view: 'journal', articleId: 'dress-up-show-up-fashion-as-self-expression' },
  '/journal/2': { view: 'journal', articleId: 'dress-up-show-up-fashion-as-self-expression' },
  '/journal/bringing-back-the-2000s-reimagining-an-iconic-era': { view: 'journal', articleId: 'bringing-back-the-2000s-reimagining-an-iconic-era' },
  '/blog/bringing-back-the-2000s-reimagining-an-iconic-era': { view: 'journal', articleId: 'bringing-back-the-2000s-reimagining-an-iconic-era' },
  '/bringing-back-the-2000s-reimagining-an-iconic-era': { view: 'journal', articleId: 'bringing-back-the-2000s-reimagining-an-iconic-era' },
  '/blog-3': { view: 'journal', articleId: 'bringing-back-the-2000s-reimagining-an-iconic-era' },
  '/journal/3': { view: 'journal', articleId: 'bringing-back-the-2000s-reimagining-an-iconic-era' },

  // Checkout & Bag redirects
  '/bag': { view: 'checkout' },
  '/cart': { view: 'checkout' },
  '/confirmation': { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' },
};

export function getProductPath(productId: string): string {
  const slug = PRODUCT_SLUG_BY_ID[productId] || productId;
  return `/${slug}`;
}

export function getPathForRoute(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'shop': {
      if (route.labelFilter === 'New Arrival') return '/new-arrivals';
      if (route.labelFilter === 'Best Seller') return '/best-sellers';
      if (route.category && route.category !== 'all') {
        return CATEGORY_PATH_BY_SLUG[route.category] || '/y2k-fashion';
      }
      if (route.collection && route.collection !== 'all') {
        return `/y2k-fashion/${route.collection}`;
      }
      return '/y2k-fashion';
    }
    case 'product':
      return getProductPath(route.productId);
    case 'collections':
      return route.focus ? `/y2k-collections/${route.focus}` : '/y2k-collections';
    case 'lookbook':
      return '/y2k-lookbook';
    case 'journal':
      if (route.articleId && JOURNAL_PATH_BY_ID[route.articleId]) {
        return JOURNAL_PATH_BY_ID[route.articleId];
      }
      return '/y2k-fashion-journal';
    case 'about':
      return '/about-clishq';
    case 'checkout':
      return '/checkout';
    case 'confirmation':
      return '/order-confirmed';
    case 'not-found':
      return route.requestedPath || '/404';
    default:
      return '/';
  }
}

export interface ResolvedBrowserUrl {
  route: AppRoute;
  canonicalPath: string;
  needsRedirect: boolean;
}

function normalizePath(rawPath: string): string {
  const clean = rawPath.trim().toLowerCase().replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function resolveBrowserUrl(
  rawPathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  rawSearch: string = typeof window !== 'undefined' ? window.location.search : '',
  rawHash: string = typeof window !== 'undefined' ? window.location.hash : '',
): ResolvedBrowserUrl {
  // Support legacy hash-based deep links (e.g. /#/shop or /#section-new-arrivals) by redirecting to clean paths
  let candidatePath = rawPathname;
  if (rawHash && rawHash.startsWith('#/')) {
    candidatePath = rawHash.slice(1);
  } else if (rawHash && rawHash.startsWith('#section-')) {
    const hashMap: Record<string, string> = {
      '#section-home': '/',
      '#section-new-arrivals': '/new-arrivals',
      '#section-collections': '/y2k-collections',
      '#section-lookbook': '/y2k-lookbook',
      '#section-journal': '/y2k-fashion-journal',
      '#section-about': '/about-clishq',
    };
    if (hashMap[rawHash.toLowerCase()]) {
      candidatePath = hashMap[rawHash.toLowerCase()];
    }
  }

  // Legacy query-parameter routing support (?category=mini-skirts, ?product=..., etc.)
  if (rawSearch) {
    const params = new URLSearchParams(rawSearch);
    const qProduct = params.get('product');
    const qArticle = params.get('article');
    const qCategory = params.get('category') as ClothingCategory | null;
    const qCollection = params.get('collection') as CollectionSlug | null;

    if (qProduct && PRODUCT_SLUG_BY_ID[qProduct]) {
      const route: AppRoute = { view: 'product', productId: qProduct };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (qArticle && JOURNAL_PATH_BY_ID[qArticle]) {
      const route: AppRoute = { view: 'journal', articleId: qArticle };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (qCategory && CATEGORY_PATH_BY_SLUG[qCategory]) {
      const route: AppRoute = { view: 'shop', category: qCategory, collection: 'all', labelFilter: 'all' };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (qCollection && COLLECTION_SLUGS.includes(qCollection)) {
      const route: AppRoute = { view: 'shop', category: 'all', collection: qCollection, labelFilter: 'all' };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
  }

  const normalized = normalizePath(candidatePath);
  const hadRawDifferences =
    rawPathname !== normalized || Boolean(rawHash) || Boolean(rawSearch);

  // 1. Canonical static & descriptive routes
  if (normalized === '/') {
    return { route: { view: 'home' }, canonicalPath: '/', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/y2k-fashion') {
    const route: AppRoute = { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' };
    return { route, canonicalPath: '/y2k-fashion', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/new-arrivals') {
    const route: AppRoute = { view: 'shop', category: 'all', collection: 'all', labelFilter: 'New Arrival' };
    return { route, canonicalPath: '/new-arrivals', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/best-sellers') {
    const route: AppRoute = { view: 'shop', category: 'all', collection: 'all', labelFilter: 'Best Seller' };
    return { route, canonicalPath: '/best-sellers', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/y2k-collections') {
    const route: AppRoute = { view: 'collections' };
    return { route, canonicalPath: '/y2k-collections', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/y2k-lookbook') {
    const route: AppRoute = { view: 'lookbook' };
    return { route, canonicalPath: '/y2k-lookbook', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/about-clishq') {
    const route: AppRoute = { view: 'about' };
    return { route, canonicalPath: '/about-clishq', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/y2k-fashion-journal') {
    const route: AppRoute = { view: 'journal' };
    return { route, canonicalPath: '/y2k-fashion-journal', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/checkout') {
    const route: AppRoute = { view: 'checkout' };
    return { route, canonicalPath: '/checkout', needsRedirect: hadRawDifferences };
  }
  if (normalized === '/order-confirmed') {
    // Direct visit to order-confirmed without an order payload redirects safely to shop
    const route: AppRoute = { view: 'shop', category: 'all', collection: 'all', labelFilter: 'all' };
    return { route, canonicalPath: '/y2k-fashion', needsRedirect: true };
  }

  // 2. Canonical Category routes
  const bareSegment = normalized.slice(1);
  if (CATEGORY_BY_SLUG_SEGMENT[bareSegment]) {
    const route: AppRoute = {
      view: 'shop',
      category: CATEGORY_BY_SLUG_SEGMENT[bareSegment],
      collection: 'all',
      labelFilter: 'all',
    };
    return { route, canonicalPath: getPathForRoute(route), needsRedirect: hadRawDifferences };
  }

  // 3. Canonical Blog Post routes
  if (JOURNAL_ID_BY_SLUG[bareSegment]) {
    const route: AppRoute = { view: 'journal', articleId: JOURNAL_ID_BY_SLUG[bareSegment] };
    return { route, canonicalPath: getPathForRoute(route), needsRedirect: hadRawDifferences };
  }

  // 4. Canonical Collection chapter & Shop collection filter routes
  if (normalized.startsWith('/y2k-collections/')) {
    const slug = normalized.replace('/y2k-collections/', '') as CollectionSlug;
    if (COLLECTION_SLUGS.includes(slug)) {
      const route: AppRoute = { view: 'collections', focus: slug };
      return { route, canonicalPath: `/y2k-collections/${slug}`, needsRedirect: hadRawDifferences };
    }
    return {
      route: { view: 'not-found', requestedPath: normalized },
      canonicalPath: normalized,
      needsRedirect: false,
    };
  }
  if (normalized.startsWith('/y2k-fashion/')) {
    const sub = normalized.replace('/y2k-fashion/', '');
    if (COLLECTION_SLUGS.includes(sub as CollectionSlug)) {
      const route: AppRoute = {
        view: 'shop',
        category: 'all',
        collection: sub as CollectionSlug,
        labelFilter: 'all',
      };
      return { route, canonicalPath: `/y2k-fashion/${sub}`, needsRedirect: hadRawDifferences };
    }
    if (CATEGORY_BY_SLUG_SEGMENT[sub]) {
      const route: AppRoute = {
        view: 'shop',
        category: CATEGORY_BY_SLUG_SEGMENT[sub],
        collection: 'all',
        labelFilter: 'all',
      };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (PRODUCT_ID_BY_SLUG[sub]) {
      const route: AppRoute = { view: 'product', productId: PRODUCT_ID_BY_SLUG[sub] };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (PRODUCT_SLUG_BY_ID[sub]) {
      const route: AppRoute = { view: 'product', productId: sub };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    return {
      route: { view: 'not-found', requestedPath: normalized },
      canonicalPath: normalized,
      needsRedirect: false,
    };
  }

  // 5. Canonical Individual Product URLs (descriptive product slugs)
  if (PRODUCT_ID_BY_SLUG[bareSegment]) {
    const route: AppRoute = { view: 'product', productId: PRODUCT_ID_BY_SLUG[bareSegment] };
    return { route, canonicalPath: getPathForRoute(route), needsRedirect: hadRawDifferences };
  }

  // 6. Legacy redirects table
  if (LEGACY_REDIRECT_ROUTES[normalized]) {
    const targetRoute = LEGACY_REDIRECT_ROUTES[normalized];
    return {
      route: targetRoute,
      canonicalPath: getPathForRoute(targetRoute),
      needsRedirect: true,
    };
  }

  // 7. Legacy /collections/:slug or /shop/:collection
  if (normalized.startsWith('/collections/') || normalized.startsWith('/collection/')) {
    const slug = normalized.split('/')[2] as CollectionSlug;
    if (COLLECTION_SLUGS.includes(slug)) {
      const route: AppRoute = { view: 'collections', focus: slug };
      return { route, canonicalPath: `/y2k-collections/${slug}`, needsRedirect: true };
    }
    return {
      route: { view: 'not-found', requestedPath: normalized },
      canonicalPath: normalized,
      needsRedirect: false,
    };
  }
  if (normalized.startsWith('/shop/')) {
    const sub = normalized.slice('/shop/'.length);
    if (COLLECTION_SLUGS.includes(sub as CollectionSlug)) {
      const route: AppRoute = { view: 'shop', category: 'all', collection: sub as CollectionSlug, labelFilter: 'all' };
      return { route, canonicalPath: `/y2k-fashion/${sub}`, needsRedirect: true };
    }
    if (PRODUCT_SLUG_BY_ID[sub]) {
      const route: AppRoute = { view: 'product', productId: sub };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (PRODUCT_ID_BY_SLUG[sub]) {
      const route: AppRoute = { view: 'product', productId: PRODUCT_ID_BY_SLUG[sub] };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    return {
      route: { view: 'not-found', requestedPath: normalized },
      canonicalPath: normalized,
      needsRedirect: false,
    };
  }

  // 8. Legacy product paths (/product/:id, /products/:id, or bare /:oldId)
  if (PRODUCT_SLUG_BY_ID[bareSegment]) {
    const route: AppRoute = { view: 'product', productId: bareSegment };
    return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
  }
  if (normalized.startsWith('/product/') || normalized.startsWith('/products/')) {
    const seg = normalized.split('/')[2] || '';
    if (PRODUCT_ID_BY_SLUG[seg]) {
      const route: AppRoute = { view: 'product', productId: PRODUCT_ID_BY_SLUG[seg] };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    if (PRODUCT_SLUG_BY_ID[seg]) {
      const route: AppRoute = { view: 'product', productId: seg };
      return { route, canonicalPath: getPathForRoute(route), needsRedirect: true };
    }
    return {
      route: { view: 'not-found', requestedPath: normalized },
      canonicalPath: normalized,
      needsRedirect: false,
    };
  }

  // 9. Unmatched URLs render custom 404 Not Found page
  return {
    route: { view: 'not-found', requestedPath: normalized },
    canonicalPath: normalized,
    needsRedirect: false,
  };
}
