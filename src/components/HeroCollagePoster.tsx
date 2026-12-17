import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OptimizedPicture } from './OptimizedPicture';
import { StarSparkleIcon } from './icons/WhimsicalMotifs';

interface CollageTile {
  id: string;
  productId: string;
  src: string;
  alt: string;
  tape?: 'left' | 'right' | 'center';
  chromePin?: boolean;
  className: string;
}

const MOBILE_COLLAGE_TILES: CollageTile[] = [
  {
    id: 'm-top-left',
    productId: 'berry-ruched-halter',
    src: '/assets/products/top_berry_halter.jpg',
    alt: 'Crushed berry-rose ruched bust halter top with denim shorts styled on a mannequin in the Clishq hero collage',
    tape: 'center',
    className:
      'top-[8%] left-[1%] w-[42vw] max-w-[172px] aspect-[3/4] -rotate-6 z-[6]',
  },
  {
    id: 'm-top-center',
    productId: 'pearl-shimmer-tiered',
    src: '/assets/products/maxi_pearl_chiffon.jpg',
    alt: 'Pearlescent blush-pink organza maxi skirt with diagonal ruffle tiers featured in the hero poster',
    chromePin: true,
    className:
      'top-[11%] left-[35%] w-[35vw] max-w-[144px] aspect-[4/5] rotate-5 z-[8]',
  },
  {
    id: 'm-top-right',
    productId: 'silver-bow-barrette-set',
    src: '/assets/products/clips_silver_bow_set.jpg',
    alt: 'Mirror-silver ribbon bow barrettes with faceted pink crystal hearts arranged in the mobile hero collage',
    tape: 'left',
    className:
      'top-[9%] right-[1%] w-[28vw] max-w-[116px] aspect-square rotate-11 z-[7]',
  },
  {
    id: 'm-bottom-left',
    productId: 'star-patch-denim-mini',
    src: '/assets/products/mini_star_patch_denim.jpg',
    alt: 'Washed blue Y2K denim mini skirt with three indigo star appliqués and frayed hem in the mobile hero collage',
    chromePin: true,
    className:
      'bottom-[23%] left-[1%] w-[41vw] max-w-[168px] aspect-[4/3] rotate-6 z-[7]',
  },
  {
    id: 'm-bottom-mid',
    productId: 'moss-fairy-halter',
    src: '/assets/products/top_sage_halter.jpg',
    alt: 'Olive-sage floral mesh handkerchief halter top styled on a mannequin in the lower hero collage',
    className:
      'bottom-[26%] left-[35%] w-[31vw] max-w-[130px] aspect-[3/4] -rotate-8 z-[5]',
  },
  {
    id: 'm-bottom-right',
    productId: 'mulberry-crescent-hobo',
    src: '/assets/products/bag_mulberry_crescent.jpg',
    alt: 'Glossy burgundy-mulberry pleated crescent hobo bag with silver ring hardware in the hero collage',
    tape: 'right',
    className:
      'bottom-[21%] right-[1%] w-[38vw] max-w-[158px] aspect-[4/5] -rotate-5 z-[8]',
  },
];

const DESKTOP_COLLAGE_TILES: CollageTile[] = [
  {
    id: 'd-upper-left',
    productId: 'berry-ruched-halter',
    src: '/assets/products/top_berry_halter.jpg',
    alt: 'Dusty berry floral Y2K halter top with twisted ruched bust and frayed denim shorts on a mannequin',
    tape: 'center',
    className:
      'top-[8%] left-[2%] lg:left-[3%] w-[20vw] max-w-[258px] aspect-[3/4] -rotate-6 z-[7]',
  },
  {
    id: 'd-upper-mid-left',
    productId: 'silver-bow-barrette-set',
    src: '/assets/products/clips_silver_bow_set.jpg',
    alt: 'Sculpted silver bow hair clips and metallic ribbon barrettes with pale rose heart crystals',
    chromePin: true,
    className:
      'top-[6%] left-[25%] lg:left-[26%] w-[14vw] max-w-[180px] aspect-square rotate-8 z-[5]',
  },
  {
    id: 'd-upper-center-pink',
    productId: 'foldover-pleat-mini',
    src: '/assets/products/mini_pleated_foldover.jpg',
    alt: 'Heather grey box-pleated Y2K mini skirt with ivory ribbed fold-over waist and twin buckles',
    tape: 'right',
    className:
      'top-[13%] left-[44%] w-[13vw] max-w-[172px] aspect-[4/3] -rotate-5 z-[4]',
  },
  {
    id: 'd-upper-center-right',
    productId: 'pearl-shimmer-tiered',
    src: '/assets/products/maxi_pearl_chiffon.jpg',
    alt: 'Shimmering blush-mauve organza fairy maxi skirt with cascading diagonal chiffon ruffles',
    tape: 'left',
    className:
      'top-[6%] right-[22%] lg:right-[21%] w-[17vw] max-w-[225px] aspect-[3/4] rotate-4 z-[8]',
  },
  {
    id: 'd-upper-right',
    productId: 'midnight-star-chain-bag',
    src: '/assets/products/bag_midnight_chain.jpg',
    alt: 'Black Y2K faux-leather shoulder bag draped in layered silver star-charm chains and metal studs',
    chromePin: true,
    className:
      'top-[11%] right-[1.5%] lg:right-[3%] w-[18.5vw] max-w-[240px] aspect-[4/5] -rotate-7 z-[6]',
  },
  {
    id: 'd-lower-left',
    productId: 'star-patch-denim-mini',
    src: '/assets/products/mini_star_patch_denim.jpg',
    alt: 'Faded blue denim mini skirt with three stitched dark-indigo star patches and frayed hem',
    className:
      'bottom-[14%] left-[4%] lg:left-[6%] w-[19.5vw] max-w-[252px] aspect-[4/3] rotate-6 z-[8]',
  },
  {
    id: 'd-lower-mid-left',
    productId: 'moss-fairy-halter',
    src: '/assets/products/top_sage_halter.jpg',
    alt: 'Moss-green botanical print chiffon halter top with plunging neckline and handkerchief hem',
    tape: 'right',
    className:
      'bottom-[16%] left-[30%] lg:left-[31%] w-[15.5vw] max-w-[210px] aspect-[3/4] -rotate-5 z-[6]',
  },
  {
    id: 'd-lower-mid-right',
    productId: 'monarch-butterfly-maxi',
    src: '/assets/products/maxi_butterfly_mesh.jpg',
    alt: 'Taupe stretch-mesh maxi skirt covered in monarch butterfly prints with waist tie and fluted hem',
    className:
      'bottom-[12%] right-[25%] lg:right-[26%] w-[15vw] max-w-[198px] aspect-[3/4] rotate-7 z-[7]',
  },
  {
    id: 'd-lower-right',
    productId: 'mulberry-crescent-hobo',
    src: '/assets/products/bag_mulberry_crescent.jpg',
    alt: 'Pebbled deep mulberry crescent shoulder bag with pleated front panel and silver O-ring hardware',
    tape: 'center',
    chromePin: true,
    className:
      'bottom-[14%] right-[2.5%] lg:right-[4%] w-[18.5vw] max-w-[242px] aspect-[4/5] -rotate-4 z-[9]',
  },
];

const CollageCutoutCard: React.FC<{
  tile: CollageTile;
  onSelect: (productId: string) => void;
}> = ({ tile, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(tile.productId)}
      className={`group absolute ${tile.className} bg-[#FAF6F2] p-1.5 sm:p-2 rounded-xl sm:rounded-2xl border border-[#D8DFE8] shadow-[0_18px_42px_rgba(20,11,9,0.58)] hover:scale-[1.04] hover:z-30 transition-transform duration-300 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6B8C7]`}
    >
      <span className="sr-only">Inspect piece in boutique: </span>
      {/* Baby Pink Archival Tape Strip */}
      {tile.tape && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-1.5 h-2.5 sm:h-3 w-8 sm:w-12 bg-[#E6B8C7]/95 border border-[#D8DFE8]/80 shadow-xs z-10 ${
            tile.tape === 'left'
              ? 'left-3 -rotate-12'
              : tile.tape === 'right'
              ? 'right-3 rotate-12'
              : 'left-1/2 -translate-x-1/2 -rotate-3'
          }`}
        />
      )}

      {/* Metallic Silver Corner Pin */}
      {tile.chromePin && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-2 z-10 w-5 h-5 rounded-full bg-chrome-silver flex items-center justify-center shadow-md"
        >
          <StarSparkleIcon className="w-2.5 h-2.5 text-[#362420]" />
        </span>
      )}

      <div className="w-full h-full bg-[#FFFFFF] rounded-lg sm:rounded-xl overflow-hidden border border-[#49332E]/10 p-1">
        <OptimizedPicture
          src={tile.src}
          alt={tile.alt}
          priority
          sizes="(max-width: 767px) 42vw, 258px"
          className="block w-full h-full"
          imgClassName="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </button>
  );
};

export const HeroCollagePoster: React.FC = () => {
  const { navigate } = useStore();

  const handleOpenProduct = (productId: string) => {
    navigate({ view: 'product', productId });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="section-home"
      className="relative w-full bg-[#49332E] text-[#FAF6F2] overflow-hidden"
    >
      <div className="relative max-w-[1440px] mx-auto min-h-[calc(100svh-96px)] md:min-h-[calc(100vh-64px)] flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-3 pb-5 sm:pt-6 sm:pb-8">
        {/* Background Asymmetrical Collage Layer — Mobile Composition */}
        <div
          aria-label="Featured Garment Collage"
          className="md:hidden absolute inset-x-2 inset-y-2 pointer-events-auto"
        >
          {MOBILE_COLLAGE_TILES.map((tile) => (
            <CollageCutoutCard
              key={tile.id}
              tile={tile}
              onSelect={handleOpenProduct}
            />
          ))}
        </div>

        {/* Background Asymmetrical Collage Layer — Desktop & Tablet Composition */}
        <div
          aria-label="Featured Garment Collage"
          className="hidden md:block absolute inset-x-4 lg:inset-x-8 inset-y-4 pointer-events-auto"
        >
          {DESKTOP_COLLAGE_TILES.map((tile) => (
            <CollageCutoutCard
              key={tile.id}
              tile={tile}
              onSelect={handleOpenProduct}
            />
          ))}
        </div>

        {/* Soft Central Chocolate Halo so Foreground Stretched CLISHQ Stays Unmistakably Crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[12]"
          style={{
            background:
              'radial-gradient(ellipse 88% 32% at 50% 48%, rgba(73,51,46,0.78) 0%, rgba(73,51,46,0.38) 56%, rgba(73,51,46,0) 100%)',
          }}
        />

        {/* Top Editorial Masthead Micro-Line (No Clishq Wordmark Here) */}
        <div className="relative z-20 flex items-center justify-between gap-2 border-b border-[#D8DFE8]/30 pb-2.5">
          <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#E6B8C7] whitespace-nowrap">
            <StarSparkleIcon metallic className="w-3 h-3 shrink-0" />
            <span>Issue 04 · Y2K Archive</span>
          </div>
          <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#FAF6F2]/90 whitespace-nowrap tabular-nums">
            ₹499 – ₹1,999
          </span>
        </div>

        {/* Center Foreground: Oversized Stretched, Flattened Wide CLISHQ Wordmark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 my-auto py-4 sm:py-8 pointer-events-none select-none"
        >
          {/* High-contrast Editorial Micro-Label Pill Strip so text never blends into white cutout plates */}
          <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
            <span className="inline-block text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#E6B8C7] bg-[#362420]/90 border border-[#D8DFE8]/35 px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm">
              A Little Out of the Ordinary
            </span>
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-[#D8DFE8] bg-[#362420]/90 border border-[#D8DFE8]/35 px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm">
              Independent Atelier
            </span>
          </div>

          <div aria-label="CLISHQ" className="w-full overflow-visible">
            <span className="sr-only">CLISHQ</span>

            {/* Mobile Wide Stretched Editorial Wordmark (Strong vertical impact + edge-to-edge stretch) */}
            <svg
              viewBox="0 0 1200 205"
              role="img"
              aria-hidden="true"
              className="md:hidden w-full h-auto block overflow-visible"
            >
              <defs>
                <linearGradient id="clishq-offwhite-chrome-m" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="42%" stopColor="#FAF6F2" />
                  <stop offset="78%" stopColor="#EFE5E0" />
                  <stop offset="100%" stopColor="#D8DFE8" />
                </linearGradient>
                <filter id="clishq-shadow-m" x="-6%" y="-15%" width="112%" height="145%">
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="10"
                    floodColor="#1B0E0C"
                    floodOpacity="0.88"
                  />
                </filter>
              </defs>

              <text
                x="600"
                y="0"
                textAnchor="middle"
                textLength="1176"
                lengthAdjust="spacingAndGlyphs"
                transform="translate(0, 178) scale(1, 0.82)"
                fill="url(#clishq-offwhite-chrome-m)"
                stroke="#D8DFE8"
                strokeWidth="3.5"
                paintOrder="stroke fill"
                filter="url(#clishq-shadow-m)"
                style={{
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 800,
                  fontSize: '198px',
                }}
              >
                CLISHQ
              </text>
            </svg>

            {/* Desktop Wide Flattened Stretched Editorial Wordmark */}
            <svg
              viewBox="0 0 1200 156"
              role="img"
              aria-hidden="true"
              className="hidden md:block w-full h-auto overflow-visible"
            >
              <defs>
                <linearGradient id="clishq-offwhite-chrome-d" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="42%" stopColor="#FAF6F2" />
                  <stop offset="78%" stopColor="#EFE5E0" />
                  <stop offset="100%" stopColor="#D8DFE8" />
                </linearGradient>
                <filter id="clishq-shadow-d" x="-6%" y="-15%" width="112%" height="145%">
                  <feDropShadow
                    dx="0"
                    dy="8"
                    stdDeviation="9"
                    floodColor="#1B0E0C"
                    floodOpacity="0.85"
                  />
                </filter>
              </defs>

              <text
                x="600"
                y="0"
                textAnchor="middle"
                textLength="1178"
                lengthAdjust="spacingAndGlyphs"
                transform="translate(0, 136) scale(1, 0.64)"
                fill="url(#clishq-offwhite-chrome-d)"
                stroke="#D8DFE8"
                strokeWidth="2.8"
                paintOrder="stroke fill"
                filter="url(#clishq-shadow-d)"
                style={{
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 800,
                  fontSize: '198px',
                }}
              >
                CLISHQ
              </text>
            </svg>
          </div>

          {/* Slim Metallic Chrome Accent Bar & Baby Pink Sub-Tag */}
          <div className="mt-2 sm:mt-3 flex items-center gap-2 sm:gap-3 px-0.5">
            <div className="chrome-hairline flex-1" aria-hidden="true" />
            <span className="text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.24em] text-[#FAF6F2] bg-[#362420]/90 px-2.5 sm:px-3 py-1 rounded-full border border-[#D8DFE8]/50 whitespace-nowrap shadow-sm">
              Halters · Minis · Maxis · Bags
            </span>
            <div className="chrome-hairline flex-1" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Bottom Editorial Footer Bar with High-Contrast CTA */}
        <div className="relative z-20 pt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 border-t border-[#D8DFE8]/30 bg-[#49332E]/92 sm:bg-transparent backdrop-blur-xs sm:backdrop-blur-none -mx-4 px-4 sm:mx-0 sm:px-0 py-2 sm:py-0">
          <div className="max-w-lg sm:bg-[#362420]/85 sm:backdrop-blur-xs sm:px-4 sm:py-3 sm:rounded-xl sm:border sm:border-[#D8DFE8]/30 space-y-1">
            <h1 className="font-pixel text-lg sm:text-2xl text-[#FAF6F2] leading-tight">
              Y2K Fashion for the Modern It-Girl
            </h1>
            <p className="text-[11px] sm:text-xs text-[#E6B8C7]/95 leading-snug">
              Playful Y2K silhouettes in chocolate brown, baby pink, off-white, and mirror silver. Tap any garment plate to inspect.
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3 min-h-[44px] rounded-full bg-chrome-silver text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Explore More</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('section-lookbook')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[44px] rounded-full chrome-ring bg-[#362420]/95 text-[#FAF6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Lookbook</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
