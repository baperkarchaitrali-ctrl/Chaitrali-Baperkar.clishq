import {
  ClothingCategory,
  ClothingSize,
  CollectionMeta,
  CollectionSlug,
  Garment,
  LookbookSpread,
} from '../types';

export const SHEET_IMAGES = {
  halters: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.24.16_PM__1__d20b4fca.jpeg',
  bags: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.24.17_PM_9d1547c7.jpeg',
  clips: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.24.18_PM__1__0e992397.jpeg',
  minis: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.24.17_PM__2__a0e925b5.jpeg',
  maxis: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.24.16_PM_b33a4753.jpeg',
} as const;

export const SHEET_IMAGE_ALTS = {
  halters:
    'Nine-piece Y2K halter and camisole styling sheet displaying sage mesh, berry ruched, paisley, and pinstripe tops on white torso mannequins with layered necklaces and shoulder bags',
  bags:
    'Eleven-piece vintage handbag archive showing slouchy mulberry, distressed olive, black studded, and glazed navy Y2K shoulder bags with silver chains and buckles',
  clips:
    'Flat-lay silver hair clip collection featuring metallic bow barrettes with pink heart crystals, rhinestone star pins, cut-out flower clips, and glitter snap pins',
  minis:
    'Ten-piece Y2K mini skirt archive displaying washed blue and black denim minis with star patches, brass O-ring belts, cargo flap pockets, and a pleated grey knit fold-over skirt',
  maxis:
    'Sixteen-piece fairy and boho maxi skirt grid showing tiered paisley, suede corset lace-up, butterfly mesh, moss floral wrap, and shimmering rose organza skirts',
} as const;

export const CAMPAIGN_IMAGES = {
  heroPrimary: '/assets/products/top_berry_halter.jpg',
  heroSecondary: '/assets/products/maxi_pearl_chiffon.jpg',
  heroAccent: '/assets/products/bag_mulberry_crescent.jpg',
  heroClips: '/assets/products/clips_silver_bow_set.jpg',
  romanticEdit: '/assets/products/maxi_pearl_chiffon.jpg',
  afterHours: '/assets/products/bag_mulberry_crescent.jpg',
  vintageDaydream: '/assets/products/top_sage_halter.jpg',
  playfulY2k: '/assets/products/mini_star_patch_denim.jpg',
} as const;

export const FREE_SHIPPING_THRESHOLD_INR = 1499;
export const STANDARD_SHIPPING_INR = 99;

export function formatRupees(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export const CLOTHING_CATEGORIES: { slug: ClothingCategory | 'all'; label: string }[] = [
  { slug: 'all', label: 'All Pieces' },
  { slug: 'tops-corsets', label: 'Halters & Tops' },
  { slug: 'mini-skirts', label: 'Y2K Mini Skirts' },
  { slug: 'maxi-skirts', label: 'Fairy Maxi Skirts' },
  { slug: 'handbags', label: 'Vintage Handbags' },
  { slug: 'hair-clips', label: 'Silver Hair Clips' },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'romantic-edit',
    title: 'The Romantic Edit',
    subtitle: 'Ruched berry halters, tiered organza maxis & silver bow clips',
    seasonTag: 'Chapter I · Twilight Conservatory',
    description:
      'Softly gathered bust halters paired with pearlescent ruffled maxi skirts and delicate crystal-heart bow barrettes.',
    moodNote: 'Berry crushed prints paired with flowing chiffon tiers.',
    accentBg: '#FAF6F2',
    accentText: '#49332E',
    image: '/assets/products/maxi_pearl_chiffon.jpg',
    imageAlt:
      'The Romantic Edit banner featuring a shimmering pale blush-rose organza maxi skirt with diagonal cascading chiffon ruffles',
  },
  {
    slug: 'after-hours',
    title: 'After Hours',
    subtitle: 'Beaded plunge halters, buckled minis & studded leather bags',
    seasonTag: 'Chapter II · Velvet Nocturne',
    description:
      'Cut for candlelit evenings and late trains home. Deep mulberry tones meet buckled dark-wash minis and star-chain shoulder bags.',
    moodNote: 'Deep plum leatherette, silver buckles, and chalk pinstripes.',
    accentBg: '#49332E',
    accentText: '#FAF6F2',
    image: '/assets/products/bag_mulberry_crescent.jpg',
    imageAlt:
      'After Hours collection banner showcasing a glossy deep mulberry pleated hobo shoulder bag with silver ring clasps and front buckle tabs',
  },
  {
    slug: 'vintage-daydream',
    title: 'Vintage Daydream',
    subtitle: 'Moss handkerchief halters, butterfly mesh maxis & blossom pins',
    seasonTag: 'Chapter III · Secret Garden',
    description:
      'Inspired by pressed flowers and nostalgic 90s silhouettes—sage paisley halters, botanical mermaid skirts, and olive utility hobos.',
    moodNote: 'Airy floral mesh, moss georgette, and distressed olive straps.',
    accentBg: '#FAF6F2',
    accentText: '#49332E',
    image: '/assets/products/top_sage_halter.jpg',
    imageAlt:
      'Vintage Daydream banner displaying an olive-green woodland floral mesh halter top with a deep V-neck and pointed handkerchief hem on a mannequin',
  },
  {
    slug: 'playful-collection',
    title: 'The Playful Collection',
    subtitle: 'Star-patch denim minis, pleated fold-overs & celestial clips',
    seasonTag: 'Chapter IV · Sugar & Static',
    description:
      'Our bold Y2K edit—raw-edge star denim skirts, fold-over box pleats, O-ring halters, and shimmering rhinestone star pins.',
    moodNote: 'Washed indigo denim, twilight paisley, and mirror silver.',
    accentBg: '#E6B8C7',
    accentText: '#49332E',
    image: '/assets/products/mini_star_patch_denim.jpg',
    imageAlt:
      'The Playful Collection banner highlighting a faded indigo denim mini skirt appliquéd with three dark raw-edge star patches and frayed hems',
  },
];

export const SIZE_GUIDE_ROWS: {
  size: Exclude<ClothingSize, 'ONE SIZE'>;
  us: string;
  ukEu: string;
  bustIn: string;
  waistIn: string;
  hipIn: string;
  bustCm: string;
  waistCm: string;
  hipCm: string;
}[] = [
  { size: 'XXS', us: '00', ukEu: '4 / 32', bustIn: '30–31"', waistIn: '23–24"', hipIn: '33–34"', bustCm: '76–79', waistCm: '58–61', hipCm: '84–86' },
  { size: 'XS', us: '0–2', ukEu: '6 / 34', bustIn: '32–33"', waistIn: '25–26"', hipIn: '35–36"', bustCm: '81–84', waistCm: '63–66', hipCm: '89–91' },
  { size: 'S', us: '4–6', ukEu: '8–10 / 36', bustIn: '34–35"', waistIn: '27–28"', hipIn: '37–38"', bustCm: '86–89', waistCm: '68–71', hipCm: '94–97' },
  { size: 'M', us: '8–10', ukEu: '12 / 38–40', bustIn: '36–37.5"', waistIn: '29–30.5"', hipIn: '39–40.5"', bustCm: '91–95', waistCm: '74–77', hipCm: '99–103' },
  { size: 'L', us: '12–14', ukEu: '14–16 / 42', bustIn: '39–40.5"', waistIn: '32–33.5"', hipIn: '42–43.5"', bustCm: '99–103', waistCm: '81–85', hipCm: '107–111' },
  { size: 'XL', us: '16', ukEu: '18 / 44–46', bustIn: '42–44"', waistIn: '35–37"', hipIn: '45–47"', bustCm: '107–112', waistCm: '89–94', hipCm: '114–119' },
];

export const GARMENTS: Garment[] = [
  // --- Y2K HALTER & FAIRY TOPS (₹699 – ₹899) ---
  {
    id: 'moss-fairy-halter',
    name: 'Sylvan Moss Handkerchief Halter',
    category: 'tops-corsets',
    collection: 'vintage-daydream',
    price: 799,
    tagline: 'Olive-sage printed mesh halter with jagged handkerchief hem',
    description:
      'Cut in airy moss-printed stretch mesh with a plunging halter tie and fluttery asymmetrical points that dance above low-rise skirts or fairy maxis.',
    fabricNotes: '94% recycled polyester mesh, 6% elastane · Lined bust panel',
    careNotes: 'Cold gentle hand wash; dry flat in shade.',
    fitNotes: 'Adjustable halter neck ribbon for custom plunge and bust support.',
    badge: 'New Arrival',
    featuredRank: 1,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sage Garden', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Botanical Mesh' },
      { name: 'Forest Velvet', hex: '#000000', trimHex: '#FFFFFF', finish: 'Woodland Print' },
    ],
    primaryImage: '/assets/products/top_sage_halter.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Olive-sage botanical print mesh halter top with plunging V-neckline and jagged handkerchief hem styled with black mini skirt, layered beaded necklaces, and black shoulder bag on a white mannequin',
    hoverImageAlt:
      'Sylvan Moss Handkerchief Halter shown in the top-left corner of the Clishq Y2K halters lookbook sheet alongside berry, paisley, and pinstripe halter styles',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'berry-ruched-halter',
    name: 'Bramble Ruched Bust Halter',
    category: 'tops-corsets',
    collection: 'romantic-edit',
    price: 849,
    tagline: 'Vintage berry-rose gathered halter top with sweetheart twist',
    description:
      'Softly gathered along the centre bust with a twisted knot detail and flowing flared hem in faded rose-berry print.',
    fabricNotes: '95% modal jersey, 5% spandex',
    careNotes: 'Machine wash cold inside mesh laundry bag.',
    fitNotes: 'Fitted through the bust with breezy waist flare.',
    badge: 'Best Seller',
    featuredRank: 2,
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Mulberry Wine', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Crushed Print' },
      { name: 'Vintage Rose', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Rose Tapestry' },
    ],
    primaryImage: '/assets/products/top_berry_halter.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Dusty berry-rose floral print halter top with a twisted gathered bust, flared peplum drape, silver pendant necklace, and frayed denim shorts on a white torso mannequin',
    hoverImageAlt:
      'Bramble Ruched Bust Halter featured on the Clishq nine-piece halter styling sheet with matching Y2K tops',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'lagoon-paisley-cami',
    name: 'Twilight Paisley Asymmetrical Cami',
    category: 'tops-corsets',
    collection: 'playful-collection',
    price: 749,
    tagline: 'Deep twilight-teal paisley spaghetti top with ruffled hem',
    description:
      'Delicate Y2K spaghetti straps paired with swirling twilight paisley mesh and a sculpted handkerchief trim.',
    fabricNotes: '92% nylon mesh, 8% spandex · Double-layered front',
    careNotes: 'Hand wash cold; hang dry.',
    fitNotes: 'Body-skimming stretch silhouette.',
    featuredRank: 3,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Twilight Blue', hex: '#000000', trimHex: '#E6B8C7', finish: 'Paisley Mesh' },
      { name: 'Forest Velvet', hex: '#49332E', trimHex: '#FFFFFF', finish: 'Deep Teal Foil' },
    ],
    primaryImage: '/assets/products/top_teal_cami.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Deep teal sheer paisley mesh spaghetti-strap camisole with lettuce-ruffle asymmetric hem, stone pendant necklaces, and denim mini skirt on a white mannequin',
    hoverImageAlt:
      'Twilight Paisley Asymmetrical Cami displayed in the top-right slot of the Clishq Y2K halter and cami archive sheet',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'amber-mesh-halter',
    name: 'Sienna Paisley O-Ring Halter',
    category: 'tops-corsets',
    collection: 'vintage-daydream',
    price: 799,
    tagline: 'Warm sepia paisley chiffon top with beaded halter cord',
    description:
      'A nostalgic late-90s bohemian silhouette featuring sheer printed chiffon over a lined bustier and beaded tie neck.',
    fabricNotes: '100% printed silk-feel chiffon · Wooden accent beads',
    careNotes: 'Gentle hand wash cold.',
    fitNotes: 'Easy empire waist flow.',
    featuredRank: 4,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sepia Rose', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Printed Chiffon' },
      { name: 'Mauve Mist', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Dusk Paisley' },
    ],
    primaryImage: '/assets/products/top_amber_paisley.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Warm brown and sepia paisley chiffon halter top with wooden-beaded cord straps, split handkerchief front, denim shorts, and black shoulder bag on a mannequin',
    hoverImageAlt:
      'Sienna Paisley O-Ring Halter arranged on the middle row of the Clishq Y2K halter lookbook sheet',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'mulberry-beaded-halter',
    name: 'Mulberry Beaded Plunge Halter',
    category: 'tops-corsets',
    collection: 'after-hours',
    price: 899,
    tagline: 'Deep wine plunge halter accented with delicate tonal beadwork',
    description:
      'Rich mulberry-wine georgette cut with an elongated V-neckline, structured empire band, and delicate scattered bead motifs.',
    fabricNotes: '100% viscose georgette · Glass seed beads',
    careNotes: 'Spot clean or gentle cold soak.',
    fitNotes: 'True to size with adjustable halter tie.',
    badge: 'New Arrival',
    featuredRank: 5,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Mulberry Wine', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Beaded Georgette' },
      { name: 'Plum Velvet', hex: '#000000', trimHex: '#E6B8C7', finish: 'Evening Plum' },
    ],
    primaryImage: '/assets/products/top_mulberry_beaded.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Deep wine-mulberry georgette plunge halter top with floral sequin embroidery, layered cross necklace, denim mini skirt, and black leatherette purse on a mannequin',
    hoverImageAlt:
      'Mulberry Beaded Plunge Halter shown on the lower row of the Clishq Y2K evening halters styling sheet',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'nocturne-ring-halter',
    name: 'Nocturne O-Ring Graphic Halter',
    category: 'tops-corsets',
    collection: 'playful-collection',
    price: 699,
    tagline: 'Edgy Y2K keyhole halter with brass O-ring & pointed hem',
    description:
      'Fitted stretch jersey halter anchored by a centre ring clasp, graphic wing print, and pointed shark-bite hem.',
    fabricNotes: '95% cotton jersey, 5% elastane · Antique ring clasp',
    careNotes: 'Wash cold inside out.',
    fitNotes: 'Snug sculpted fit.',
    featuredRank: 6,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Plum Ink', hex: '#000000', trimHex: '#E6B8C7', finish: 'Washed Black Knit' },
    ],
    primaryImage: '/assets/products/top_nocturne_graphic.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Black fitted Y2K halter top with a bronze centre bust O-ring, gothic crest graphic print, silver necklaces, white shoulder bag, and grey low-rise jeans on a mannequin',
    hoverImageAlt:
      'Nocturne O-Ring Graphic Halter displayed on the bottom row of the Clishq Y2K halters style sheet',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },
  {
    id: 'pinstripe-salon-halter',
    name: 'Midnight Pinstripe Halter Top',
    category: 'tops-corsets',
    collection: 'after-hours',
    price: 899,
    tagline: 'Tailored pinstripe halter with ruched waist & crisp collar',
    description:
      'Sharp 2000s suiting meets evening glamour—vertical pinstripes elongate the torso with subtle waist shirring.',
    fabricNotes: '72% polyester suiting, 25% viscose, 3% elastane',
    careNotes: 'Gentle machine wash or dry clean.',
    fitNotes: 'Tailored hourglass fit with back clasp.',
    featuredRank: 7,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Twilight Stripe', hex: '#000000', trimHex: '#FFFFFF', finish: 'Chalk Pinstripe' },
    ],
    primaryImage: '/assets/products/top_pinstripe_halter.jpg',
    hoverImage: SHEET_IMAGES.halters,
    imageAlt:
      'Black tailored suiting halter top with crisp white pinstripes, deep V-neck, shirred midsection, cross necklace, chocolate brown shoulder bag, and denim mini skirt',
    hoverImageAlt:
      'Midnight Pinstripe Halter Top featured on the bottom-right corner of the Clishq Y2K halters archive sheet',
    silhouette: 'ribbon-blouse',
    studioPlate: true,
  },

  // --- Y2K MINI SKIRTS (₹1,099 – ₹1,299) ---
  {
    id: 'star-patch-denim-mini',
    name: 'Constellation Star-Patch Denim Mini',
    category: 'mini-skirts',
    collection: 'playful-collection',
    price: 1299,
    tagline: 'Vintage-wash denim micro skirt with raw-edge star appliqués',
    description:
      'Low-mid rise indigo denim finished with three indigo star patches, contrast topstitching, and lightly frayed hems.',
    fabricNotes: '100% rigid vintage cotton denim',
    careNotes: 'Wash cold separately; line dry.',
    fitNotes: 'Low-mid rise fit; size up if between sizes.',
    badge: 'New Arrival',
    featuredRank: 8,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Twilight Indigo', hex: '#000000', trimHex: '#E6B8C7', finish: 'Washed Star Denim' },
    ],
    primaryImage: '/assets/products/mini_star_patch_denim.jpg',
    hoverImage: SHEET_IMAGES.minis,
    imageAlt:
      'Low-rise washed blue denim Y2K mini skirt featuring three dark indigo raw-edge star patches stitched across the front and a slightly frayed hem',
    hoverImageAlt:
      'Constellation Star-Patch Denim Mini shown alongside belted Y2K denim and pleated mini skirts on the Clishq mini skirt archive sheet',
    silhouette: 'y2k-mini',
    studioPlate: true,
  },
  {
    id: 'foldover-pleat-mini',
    name: 'Ivory Fold-Over Pleated Mini',
    category: 'mini-skirts',
    collection: 'playful-collection',
    price: 1149,
    tagline: 'Box-pleat grey mini with contrasting knit fold-over waistband',
    description:
      'Sporty-sweet Y2K proportions pairing a soft heather knit skirt with an ivory ribbed fold-over waist and twin miniature buckles.',
    fabricNotes: '80% combed cotton knit, 20% polyester',
    careNotes: 'Cold gentle wash; dry flat.',
    fitNotes: 'Stretchy ribbed fold-over waist accommodates high or low-rise styling.',
    badge: 'Best Seller',
    featuredRank: 9,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Mauve Grey', hex: '#FFFFFF', trimHex: '#49332E', finish: 'Rib & Pleat Knit' },
    ],
    primaryImage: '/assets/products/mini_pleated_foldover.jpg',
    hoverImage: SHEET_IMAGES.minis,
    imageAlt:
      'Heather grey box-pleated Y2K knit mini skirt with a wide ivory ribbed fold-over waistband and double side buckle tabs on white background',
    hoverImageAlt:
      'Ivory Fold-Over Pleated Mini displayed next to washed denim mini skirts on the Clishq Y2K mini skirt curation sheet',
    silhouette: 'y2k-mini',
    studioPlate: true,
  },
  {
    id: 'obsidian-belted-mini',
    name: 'Obsidian Buckled Micro Mini',
    category: 'mini-skirts',
    collection: 'after-hours',
    price: 1199,
    tagline: 'Wide-belted dark cotton twill mini with side zip detail',
    description:
      'Structured low-rise micro mini featuring an integrated grommet belt, brushed silver rectangular buckle, and diagonal hem zipper.',
    fabricNotes: '98% cotton twill, 2% elastane',
    careNotes: 'Cold wash inside out.',
    fitNotes: 'Sits cleanly across the high hip.',
    featuredRank: 10,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Plum Ink', hex: '#000000', trimHex: '#E6B8C7', finish: 'Brushed Twill' },
    ],
    primaryImage: '/assets/products/mini_obsidian_belted.jpg',
    hoverImage: SHEET_IMAGES.minis,
    imageAlt:
      'Black low-rise Y2K micro mini skirt with a wide integrated eyelet belt, rectangular silver metal buckle, and vertical side zipper detail',
    hoverImageAlt:
      'Obsidian Buckled Micro Mini featured at the top-left of the Clishq belted mini skirt editorial archive sheet',
    silhouette: 'y2k-mini',
    studioPlate: true,
  },
  {
    id: 'indigo-ring-denim-mini',
    name: 'Indigo O-Ring Belted Denim Mini',
    category: 'mini-skirts',
    collection: 'playful-collection',
    price: 1099,
    tagline: 'Dark-wash utility denim mini with brass O-ring grommet belt',
    description:
      'Patch front pockets and vintage brass O-ring hardware turn classic washed indigo into a staple pairing for lace camis and velvet halters.',
    fabricNotes: '100% mid-weight cotton denim',
    careNotes: 'Machine wash cold.',
    fitNotes: 'True to size low-rise mini.',
    featuredRank: 11,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Twilight Denim', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Dark Rinse Denim' },
    ],
    primaryImage: '/assets/products/mini_indigo_o_ring.jpg',
    hoverImage: SHEET_IMAGES.minis,
    imageAlt:
      'Dark-rinse indigo Y2K denim mini skirt with curved front patch pockets, contrast topstitching, and a wide grommet belt with a round brass O-ring buckle',
    hoverImageAlt:
      'Indigo O-Ring Belted Denim Mini shown at the top-right of the Clishq denim mini skirt sheet',
    silhouette: 'y2k-mini',
    studioPlate: true,
  },
  {
    id: 'cargo-buckled-mini',
    name: 'Velvet-Black Cargo Pocket Mini',
    category: 'mini-skirts',
    collection: 'after-hours',
    price: 1249,
    tagline: 'Structured cargo mini skirt with flap pockets & silver buckle',
    description:
      'Clean A-line silhouette softened with utilitarian flap pockets and an adjustable waist belt.',
    fabricNotes: '97% cotton canvas, 3% elastane · Built-in inner shorts',
    careNotes: 'Cold gentle cycle.',
    fitNotes: 'Mid-rise with built-in cotton shorts.',
    featuredRank: 12,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Plum Ink', hex: '#000000', trimHex: '#FFFFFF', finish: 'Matte Canvas' },
    ],
    primaryImage: '/assets/products/mini_cargo_pocket.jpg',
    hoverImage: SHEET_IMAGES.minis,
    imageAlt:
      'Matte black A-line cargo mini skirt featuring twin pleated front flap pockets and a belted waist with a rectangular silver buckle and eyelets',
    hoverImageAlt:
      'Velvet-Black Cargo Pocket Mini shown on the bottom row of the Clishq Y2K mini skirt archive sheet',
    silhouette: 'y2k-mini',
    studioPlate: true,
  },

  // --- FAIRY & BOHO MAXI SKIRTS (₹1,349 – ₹1,799) ---
  {
    id: 'pearl-shimmer-tiered',
    name: 'Rose-Pearl Shimmer Tiered Maxi',
    category: 'maxi-skirts',
    collection: 'romantic-edit',
    price: 1799,
    tagline: 'Luminous blush-mauve ruffled chiffon maxi with bias drape',
    description:
      'Diagonal cascade ruffles in pearlescent rose chiffon catch every breeze. Lined to mid-thigh for effortless translucency below.',
    fabricNotes: '100% silk-blend metallic organza chiffon · Satin mini lining',
    careNotes: 'Gentle cold hand wash.',
    fitNotes: 'Elasticated satin waist with concealed side zip.',
    badge: 'New Arrival',
    featuredRank: 13,
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Vintage Rose', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Pearlescent Organza' },
    ],
    primaryImage: '/assets/products/maxi_pearl_chiffon.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Blush-pink and champagne iridescent organza maxi skirt featuring softly diagonal cascading chiffon ruffle tiers',
    hoverImageAlt:
      'Rose-Pearl Shimmer Tiered Maxi pictured on the bottom row of the Clishq fairy and boho maxi skirts editorial sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'crimson-paisley-tiered',
    name: 'Mulberry Paisley Tiered Maxi',
    category: 'maxi-skirts',
    collection: 'romantic-edit',
    price: 1599,
    tagline: 'Three-tier ruffled mulberry paisley skirt in sheer crinkle silk',
    description:
      'Floor-sweeping tiers of mulberry-red paisley print create dramatic movement with minimal weight.',
    fabricNotes: '100% crinkle viscose chiffon · Full viscose slip lining',
    careNotes: 'Cold hand wash; twist loosely to preserve crinkle texture.',
    fitNotes: 'Relaxed A-line flow with comfortable elastic waist.',
    badge: 'New Arrival',
    featuredRank: 14,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Mulberry Wine', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Crinkle Paisley' },
    ],
    primaryImage: '/assets/products/maxi_crimson_tiered.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Deep terracotta-mulberry crinkle chiffon maxi skirt with three wide ruffled horizontal tiers and intricate vintage paisley print',
    hoverImageAlt:
      'Mulberry Paisley Tiered Maxi featured on the second row of the Clishq flowing maxi skirt archive sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'camel-laceup-fairy',
    name: 'Corset-Laced Fairy Flounce Skirt',
    category: 'maxi-skirts',
    collection: 'romantic-edit',
    price: 1699,
    tagline: 'Suede-yoke draped maxi with corset lace-up front & asymmetric flounce',
    description:
      'Shaped hip yoke with delicate front corset lacing drops into voluminous flowing godet panels.',
    fabricNotes: 'Faux micro-suede yoke · Flowing crepe chiffon panels',
    careNotes: 'Dry clean or gentle cold wash.',
    fitNotes: 'Adjustable front corset tie defines the high waist.',
    featuredRank: 15,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sepia Sand', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Crepe & Suede Trim' },
    ],
    primaryImage: '/assets/products/maxi_camel_corset_skirt.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Warm camel-brown micro-suede yoke fairy skirt with front corset tie lacing and asymmetric flowing draped crepe hem',
    hoverImageAlt:
      'Corset-Laced Fairy Flounce Skirt arranged beside bohemian floral and tiered skirts on the Clishq maxi sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'monarch-butterfly-maxi',
    name: 'Monarch Mesh Mermaid Maxi',
    category: 'maxi-skirts',
    collection: 'vintage-daydream',
    price: 1549,
    tagline: '90s butterfly-print power mesh skirt with fluted ruffled hem',
    description:
      'Iconic sheer butterfly print overlaid on rose-mauve mesh, skimming the hips before flaring into a soft mermaid hem.',
    fabricNotes: '92% printed stretch mesh, 8% elastane · Opaque stretch lining',
    careNotes: 'Hand wash cold.',
    fitNotes: 'Figure-skimming stretch mesh.',
    badge: 'Best Seller',
    featuredRank: 16,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Mauve Mist', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Butterfly Mesh' },
    ],
    primaryImage: '/assets/products/maxi_butterfly_mesh.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Taupe and blush stretch-mesh maxi skirt covered in sepia monarch butterfly illustrations with a waist sash tie and fluted mermaid ruffle hem',
    hoverImageAlt:
      'Monarch Mesh Mermaid Maxi showcased on the bottom row of the Clishq whimsical maxi skirts archive sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'forest-botanical-mermaid',
    name: 'Forest Botanical Mermaid Skirt',
    category: 'maxi-skirts',
    collection: 'vintage-daydream',
    price: 1449,
    tagline: 'Moss-green botanical floral mesh maxi with graceful fluted flare',
    description:
      'Delicate dark botanical silhouettes scattered across forest-sage mesh for effortless garden-party styling.',
    fabricNotes: '94% stretch floral tulle, 6% elastane · Sage slip lining',
    careNotes: 'Cold wash gentle cycle.',
    fitNotes: 'Pull-on elasticated waistband.',
    featuredRank: 17,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Forest Velvet', hex: '#49332E', trimHex: '#000000', finish: 'Botanical Tulle' },
    ],
    primaryImage: '/assets/products/maxi_forest_floral.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Olive-forest green stretch tulle mermaid skirt patterned with delicate black botanical wildflowers in a hip-skimming flared silhouette',
    hoverImageAlt:
      'Forest Botanical Mermaid Skirt featured on the second row of the Clishq botanical maxi skirt archive sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'meadow-handkerchief-maxi',
    name: 'Meadow Rose Handkerchief Skirt',
    category: 'maxi-skirts',
    collection: 'vintage-daydream',
    price: 1349,
    tagline: 'Sage floral chiffon midi-maxi with fluttery handkerchief points',
    description:
      'Sunlit meadow florals over soft moss chiffon, cut with pointed bias hems that sway with every step.',
    fabricNotes: '100% rayon georgette',
    careNotes: 'Cold hand wash.',
    fitNotes: 'True to size with soft smocked waist.',
    featuredRank: 18,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sage Garden', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Meadow Georgette' },
    ],
    primaryImage: '/assets/products/maxi_meadow_asym.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Sage-green chiffon floral skirt with cream and dusty rose meadow blossoms, lightly gathered waist, and asymmetrical pointed handkerchief hem',
    hoverImageAlt:
      'Meadow Rose Handkerchief Skirt displayed on the right column of the Clishq fairy maxi skirts archive sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'moss-tie-maxi',
    name: 'Woodland Moss Draped Maxi Skirt',
    category: 'maxi-skirts',
    collection: 'vintage-daydream',
    price: 1399,
    tagline: 'Tie-waist earthy moss floral wrap skirt with slit flutter',
    description:
      'Draped hip sash meets subtle floral print in olive and warm earth hues.',
    fabricNotes: '100% viscose crepe',
    careNotes: 'Cool hand wash.',
    fitNotes: 'Adjustable tie waist.',
    featuredRank: 19,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sage Garden', hex: '#49332E', trimHex: '#FFFFFF', finish: 'Viscose Crepe' },
    ],
    primaryImage: '/assets/products/maxi_moss_wrap.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Earthy moss-green and rust floral draped maxi skirt featuring a knotted side-tie waist sash and flowing uneven bias hem',
    hoverImageAlt:
      'Woodland Moss Draped Maxi Skirt shown at the top-left of the Clishq Y2K fairy maxi skirts sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },
  {
    id: 'mocha-ruffle-maxi',
    name: 'Truffle Tiered Chiffon Maxi',
    category: 'maxi-skirts',
    collection: 'romantic-edit',
    price: 1499,
    tagline: 'Asymmetrical ruffled woodland skirt in layered cocoa-plum tulle',
    description:
      'Cascading ruffled tiers edged in soft lettuce-hem stitching create an enchanting fairy silhouette.',
    fabricNotes: '100% layered chiffon mesh',
    careNotes: 'Gentle hand wash.',
    fitNotes: 'High-waist comfortable elastic.',
    featuredRank: 20,
    sizes: ['XXS', 'XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Plum Espresso', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Layered Tulle' },
    ],
    primaryImage: '/assets/products/maxi_ruffle_mocha.jpg',
    hoverImage: SHEET_IMAGES.maxis,
    imageAlt:
      'Chocolate mocha layered chiffon maxi skirt in muted floral print with diagonal overlapping ruffle tiers and sheer lettuce-edge hem',
    hoverImageAlt:
      'Truffle Tiered Chiffon Maxi shown at the top row of the Clishq bohemian maxi skirt curation sheet',
    silhouette: 'tiered-skirt',
    studioPlate: true,
  },

  // --- VINTAGE Y2K HANDBAGS (₹1,799 – ₹1,999) ---
  {
    id: 'mulberry-crescent-hobo',
    name: 'Mulberry Leather Crescent Hobo',
    category: 'handbags',
    collection: 'after-hours',
    price: 1899,
    tagline: 'Slouchy deep-plum faux-leather shoulder bag with silver rings',
    description:
      'Pleated crescent silhouette crafted in supple deep mulberry leatherette with brushed silver buckle hardware and roomy everyday storage.',
    fabricNotes: 'Pebbled vegan leather · Satin twill interior lining · Zip closure',
    careNotes: 'Wipe with damp soft cloth.',
    fitNotes: 'Fits tablet, notebook, keys, wallet, and essentials.',
    badge: 'Best Seller',
    featuredRank: 21,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Mulberry Wine', hex: '#49332E', trimHex: '#E6B8C7', finish: 'Pebbled Gloss' },
    ],
    primaryImage: '/assets/products/bag_mulberry_crescent.jpg',
    hoverImage: SHEET_IMAGES.bags,
    imageAlt:
      'Glossy deep burgundy-mulberry pebbled leatherette crescent shoulder bag with pleated front body, metallic logo plaque, and chunky silver ring straps',
    hoverImageAlt:
      'Mulberry Leather Crescent Hobo shown at top-center of the Clishq vintage Y2K handbags editorial collection sheet',
    silhouette: 'pearl-bag',
    studioPlate: true,
  },
  {
    id: 'midnight-star-chain-bag',
    name: 'Midnight Star-Chain Shoulder Bag',
    category: 'handbags',
    collection: 'after-hours',
    price: 1999,
    tagline: 'Y2K multi-zip shoulder bag draped in silver star chains',
    description:
      'Studded eyelets, twin side zip pockets, and layered star charm chains give this slouchy shoulder bag unmistakable 2000s attitude.',
    fabricNotes: 'Distressed faux leather · Nickel-free silver star chains',
    careNotes: 'Spot clean; store in dust pouch.',
    fitNotes: 'Dual shoulder straps + zip-top security.',
    badge: 'New Arrival',
    featuredRank: 22,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Plum Ink', hex: '#000000', trimHex: '#E6B8C7', finish: 'Studded Leatherette' },
    ],
    primaryImage: '/assets/products/bag_midnight_chain.jpg',
    hoverImage: SHEET_IMAGES.bags,
    imageAlt:
      'Slouchy black Y2K faux-leather shoulder bag decorated with draped silver star-charm chains, round metal zipper pulls, and decorative button pins',
    hoverImageAlt:
      'Midnight Star-Chain Shoulder Bag featured alongside distressed olive and navy Y2K bags on the Clishq handbag sheet',
    silhouette: 'pearl-bag',
    studioPlate: true,
  },
  {
    id: 'olive-multi-pocket-bag',
    name: 'Sage-Olive Utility Pocket Hobo',
    category: 'handbags',
    collection: 'vintage-daydream',
    price: 1799,
    tagline: 'Earthy olive shoulder tote with contrast stitch & front flap pocket',
    description:
      'Soft distressed olive-sage hobo accented with floral clasp hardware, dual side zippers, and long comfortable shoulder straps.',
    fabricNotes: 'Washed olive faux leather · Antique brass snaps',
    careNotes: 'Wipe clean gently.',
    fitNotes: 'Generous carryall with interior phone slip.',
    featuredRank: 23,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Sage Garden', hex: '#49332E', trimHex: '#FFFFFF', finish: 'Distressed Olive' },
    ],
    primaryImage: '/assets/products/bag_olive_pocket_hobo.jpg',
    hoverImage: SHEET_IMAGES.bags,
    imageAlt:
      'Washed olive-brown faux-leather hobo tote bag with contrast tan stitching, antique flower zipper charms, vertical side zips, and a front snap pocket',
    hoverImageAlt:
      'Sage-Olive Utility Pocket Hobo centered on the Clishq vintage Y2K handbags archive sheet',
    silhouette: 'pearl-bag',
    studioPlate: true,
  },
  {
    id: 'twilight-twin-pocket-satchel',
    name: 'Twilight Twin-Buckle Satchel',
    category: 'handbags',
    collection: 'playful-collection',
    price: 1849,
    tagline: 'Deep twilight-navy bowling satchel with twin front buckle pockets',
    description:
      'Compact vintage bowling-bag shape in glazed twilight navy with O-ring handles and two belted utility pockets.',
    fabricNotes: 'Glazed vegan leather · Brass-tone buckles',
    careNotes: 'Wipe with dry flannel cloth.',
    fitNotes: 'Compact structured carryall.',
    featuredRank: 24,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Twilight Blue', hex: '#000000', trimHex: '#49332E', finish: 'Glazed Navy' },
    ],
    primaryImage: '/assets/products/bag_twilight_satchel.jpg',
    hoverImage: SHEET_IMAGES.bags,
    imageAlt:
      'Glazed deep twilight-navy Y2K bowling bag satchel featuring silver O-ring strap hardware, a central buckle strap, and twin buckled front cargo pockets',
    hoverImageAlt:
      'Twilight Twin-Buckle Satchel shown at the bottom-right of the Clishq vintage handbags collection sheet',
    silhouette: 'pearl-bag',
    studioPlate: true,
  },

  // --- SILVER Y2K HAIR CLIPS (₹499 – ₹599) ---
  {
    id: 'silver-bow-barrette-set',
    name: 'Silver Satin-Finish Bow Clip Duo',
    category: 'hair-clips',
    collection: 'romantic-edit',
    price: 499,
    tagline: 'Pair of sculptural silver ribbon bow clips with rose-crystal heart',
    description:
      'High-shine silver-toned bow barrettes inset with pale vintage-rose crystals—sweet enough for fairy braids or sleek low buns.',
    fabricNotes: 'Rhodium-plated alloy · Faceted rose glass crystal',
    careNotes: 'Keep dry; polish with soft dry cloth.',
    fitNotes: 'Set of 4 assorted bow & heart barrettes.',
    badge: 'New Arrival',
    featuredRank: 25,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Silver & Vintage Rose', hex: '#E6B8C7', trimHex: '#49332E', finish: 'Mirror Silver' },
    ],
    primaryImage: '/assets/products/clips_silver_bow_set.jpg',
    hoverImage: SHEET_IMAGES.clips,
    imageAlt:
      'Close-up of glossy silver bow hair clips alongside flat metallic ribbon barrettes inset with faceted baby-pink crystal hearts on a white background',
    hoverImageAlt:
      'Silver Satin-Finish Bow Clip Duo displayed on the top-left of the full Clishq Y2K silver hair clips sheet',
    silhouette: 'ribbon-choker',
    studioPlate: true,
  },
  {
    id: 'starlight-rhinestone-clips',
    name: 'Starlight Rhinestone Hair Pin Set',
    category: 'hair-clips',
    collection: 'playful-collection',
    price: 549,
    tagline: 'Celestial silver star, triple-star & open-star hair clips',
    description:
      'A nostalgic pack of cosmic silver clips combining open-star frames, rhinestone constellations, and sparkly glitter snap pins.',
    fabricNotes: 'Polished zinc alloy · Pavé rhinestone studs',
    careNotes: 'Avoid perfume spray; wipe gently.',
    fitNotes: 'Set of 5 celestial star clips.',
    badge: 'Best Seller',
    featuredRank: 26,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Moonlight Silver', hex: '#FFFFFF', trimHex: '#49332E', finish: 'Pavé Silver' },
    ],
    primaryImage: '/assets/products/clips_starlight_pins.jpg',
    hoverImage: SHEET_IMAGES.clips,
    imageAlt:
      'Assorted silver Y2K hair clips including an open-star outline clip, a triple pavé rhinestone star barrette, silver three-star clip, and crystal snap pin',
    hoverImageAlt:
      'Starlight Rhinestone Hair Pin Set arranged across the center of the full Clishq silver hair accessories flat-lay',
    silhouette: 'ribbon-choker',
    studioPlate: true,
  },
  {
    id: 'blossom-charm-snap-clips',
    name: 'Filigree Blossom & Bow Snap Pins',
    category: 'hair-clips',
    collection: 'vintage-daydream',
    price: 599,
    tagline: 'Dangling bow snap clips paired with silver blossom barrettes',
    description:
      'Playful Y2K snap clips featuring swinging bow charms alongside sculpted cut-out flower alligator clips.',
    fabricNotes: 'Silver-tone alloy · Glitter enamel snap coating',
    careNotes: 'Store flat in included pouch.',
    fitNotes: 'Set of 6 floral & dangling-charm pins.',
    featuredRank: 27,
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Silver Blossom', hex: '#E6B8C7', trimHex: '#000000', finish: 'Glitter & Silver' },
    ],
    primaryImage: '/assets/products/clips_blossom_charms.jpg',
    hoverImage: SHEET_IMAGES.clips,
    imageAlt:
      'Mirror-silver hair snap clips with dangling kitty and ribbon bow charms paired beside sculpted double-flower alligator clips and glitter snap pins',
    hoverImageAlt:
      'Filigree Blossom and Bow Snap Pins featured on the lower section of the Clishq Y2K hair clip sheet',
    silhouette: 'ribbon-choker',
    studioPlate: true,
  },
];

export const LOOKBOOK_SPREADS: LookbookSpread[] = [
  {
    id: 'spread-01',
    issueNumber: 'ISSUE 01 · AUTUMN REVERIE',
    title: 'The Romantic Edit',
    collection: 'romantic-edit',
    headline: 'Tiered chiffon maxis, crushed rose halters & silver bow clips.',
    editorialCopy:
      'Sweeping organza ruffles, warm sepia lace-ups, and ruched berry tops styled with shimmering silver ribbon barrettes.',
    pullQuote: '“Dressing up should feel like slipping a secret note into your own pocket.”',
    photographerNote: 'Curated Fairy Maxi & Rose Edit · ₹499 – ₹1,799',
    image: SHEET_IMAGES.maxis,
    imageAlt:
      'Issue 01 The Romantic Edit lookbook sheet showcasing sixteen fairy and boho maxi skirts with cascading rose organza ruffles, suede lace-ups, and tiered paisley chiffon',
    surfaceBg: '#49332E',
    surfaceText: '#FAF6F2',
    garmentIds: ['pearl-shimmer-tiered', 'berry-ruched-halter', 'silver-bow-barrette-set'],
  },
  {
    id: 'spread-02',
    issueNumber: 'ISSUE 02 · SALON NOCTURNE',
    title: 'After Hours',
    collection: 'after-hours',
    headline: 'Slouchy mulberry hobos, beaded halters & dark buckled minis.',
    editorialCopy:
      'When evening calls for edge—studded star-chain leather bags, deep wine georgette halters, and structured cargo mini skirts.',
    pullQuote: '“A little dramatic, entirely self-possessed, and built for late trains home.”',
    photographerNote: 'Curated Leatherette Bag Archive · ₹899 – ₹1,999',
    image: SHEET_IMAGES.bags,
    imageAlt:
      'Issue 02 After Hours lookbook sheet presenting vintage Y2K slouch bags in deep mulberry, studded black with silver star chains, distressed olive, and glazed navy',
    surfaceBg: '#E6B8C7',
    surfaceText: '#49332E',
    garmentIds: ['midnight-star-chain-bag', 'mulberry-crescent-hobo', 'mulberry-beaded-halter'],
  },
  {
    id: 'spread-03',
    issueNumber: 'ISSUE 03 · SECRET GARDEN',
    title: 'Vintage Daydream',
    collection: 'vintage-daydream',
    headline: 'Moss handkerchief halters, butterfly mesh maxis & blossom pins.',
    editorialCopy:
      'Nostalgic woodland greens and earthy paisleys—botanical mermaid skirts paired with asymmetric mesh halters and distressed olive hobos.',
    pullQuote: '“Soft pink calms the dark chocolate; together they look like an enchanted confection.”',
    photographerNote: 'Curated Halter & Mesh Study · ₹599 – ₹1,799',
    image: SHEET_IMAGES.halters,
    imageAlt:
      'Issue 03 Vintage Daydream lookbook sheet pairing nine Y2K halters and camisoles in moss mesh, sepia paisley, berry knit, and striped suiting on mannequins',
    surfaceBg: '#49332E',
    surfaceText: '#FAF6F2',
    garmentIds: ['moss-fairy-halter', 'monarch-butterfly-maxi', 'olive-multi-pocket-bag'],
  },
  {
    id: 'spread-04',
    issueNumber: 'ISSUE 04 · Y2K FANTASIA',
    title: 'The Playful Collection',
    collection: 'playful-collection',
    headline: 'Star-patch denim minis, fold-over pleats & silver starlight pins.',
    editorialCopy:
      'Playful early-2000s proportions tuned to the present—raw-edge star denim paired with twilight paisley camis and celestial hair clips.',
    pullQuote: '“Whimsy isn’t fragile—it wears star denim and silver clips first.”',
    photographerNote: 'Curated Denim Mini & Hair Clip Archive · ₹499 – ₹1,299',
    image: SHEET_IMAGES.minis,
    imageAlt:
      'Issue 04 The Playful Collection lookbook sheet featuring washed star-patch denim minis, brass O-ring denim skirts, cargo minis, and a fold-over pleated knit skirt',
    surfaceBg: '#FAF6F2',
    surfaceText: '#49332E',
    garmentIds: ['star-patch-denim-mini', 'foldover-pleat-mini', 'starlight-rhinestone-clips'],
  },
];

export function getGarmentById(id: string): Garment | undefined {
  return GARMENTS.find((g) => g.id === id);
}

export function getCollectionMeta(slug: CollectionSlug): CollectionMeta {
  return COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];
}
