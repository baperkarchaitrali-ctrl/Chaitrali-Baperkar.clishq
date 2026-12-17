import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CAMPAIGN_IMAGES } from '../data/catalog';
import { getProductPath } from '../data/routes';
import { OptimizedPicture } from '../components/OptimizedPicture';
import {
  BlossomMotifIcon,
  RibbonBowIcon,
  StarSparkleIcon,
} from '../components/icons/WhimsicalMotifs';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  const paletteSwatches = [
    {
      name: 'Chocolate Brown',
      hex: '#49332E',
      isChrome: false,
      note: 'Dominant editorial foundation, mastheads & deep espresso tailoring',
    },
    {
      name: 'Baby Pink',
      hex: '#E6B8C7',
      isChrome: false,
      note: 'Selected secondary bands, ribbons, wishlist & soft accents',
    },
    {
      name: 'Warm Off-White',
      hex: '#FAF6F2',
      isChrome: false,
      note: 'Clean gallery cards, crisp studio plates & visual breathing room',
    },
    {
      name: 'Metallic Silver',
      hex: '#D8DFE8',
      isChrome: true,
      note: 'Reflective liquid chrome borders, clasps, hairlines & callouts',
    },
  ];

  const moodboardItems = [
    {
      src: CAMPAIGN_IMAGES.vintageDaydream,
      label: 'Sylvan Moss Halter',
      alt: 'Moss-green botanical floral mesh halter top with deep neckline and handkerchief hem styled on a white mannequin',
      id: 'moss-fairy-halter',
    },
    {
      src: CAMPAIGN_IMAGES.afterHours,
      label: 'Mulberry Crescent Hobo',
      alt: 'Glossy burgundy-mulberry pleated crescent hobo shoulder bag with metallic logo badge and silver rings',
      id: 'mulberry-crescent-hobo',
    },
    {
      src: CAMPAIGN_IMAGES.playfulY2k,
      label: 'Star-Patch Denim Mini',
      alt: 'Washed blue Y2K denim mini skirt with three stitched dark indigo star appliqués and frayed lower edge',
      id: 'star-patch-denim-mini',
    },
    {
      src: CAMPAIGN_IMAGES.heroClips,
      label: 'Silver Bow Clip Duo',
      alt: 'Sculpted silver metallic bow hair clips and ribbon barrettes set with baby-pink crystal heart accents',
      id: 'silver-bow-barrette-set',
    },
  ];

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      {/* Intro Hero */}
      <section className="bg-[#362420] border-b border-[#D8DFE8]/25 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 font-press text-[9px] uppercase tracking-[0.14em] text-[#E6B8C7]">
              <RibbonBowIcon metallic className="w-5 h-5" />
              <span>Independent Fashion Label</span>
            </div>
            <h1 className="font-pixel text-3xl sm:text-5xl leading-[1.06] text-[#FAF6F2]">
              Y2K Fashion Born Between a Vintage Salon &amp;{' '}
              <span className="bg-[#E6B8C7] text-[#49332E] px-2 py-0.5 rounded-md">
                Late-90s Cutting Room.
              </span>
            </h1>
            <p className="text-base text-[#FAF6F2]/85 leading-relaxed">
              CLISHQ was founded for anyone tired of beige minimalism and disposable trends. We design and curate pieces with memory—handkerchief halters that pair unexpectedly with star-patched denim minis, tiered fairy maxis, buckled leatherette hobos, and mirror-silver ribbon clips.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {moodboardItems.map((piece) => (
              <a
                key={piece.id}
                href={getProductPath(piece.id)}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate({ view: 'product', productId: piece.id });
                  }
                }}
                className="rounded-2xl overflow-hidden bg-[#FFFFFF] p-3 atelier-frame aspect-square cursor-pointer hover:scale-[1.02] transition-transform flex flex-col justify-between"
              >
                <span className="sr-only">Inspect {piece.label}: </span>
                <div className="flex-1 min-h-0">
                  <OptimizedPicture
                    src={piece.src}
                    alt={piece.alt}
                    priority
                    sizes="(max-width: 1024px) 44vw, 280px"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-contain"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#49332E] text-center pt-1 font-semibold truncate">
                  {piece.label}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Three Tenets — Uniform Off-White Cards on Chocolate Brown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Whimsy With Attitude',
              copy: 'Behind every ruffled chiffon tier or silver bow sits an expressive silhouette meant to mix effortlessly across romantic and Y2K moods.',
              icon: <StarSparkleIcon metallic className="w-5 h-5" />,
            },
            {
              title: 'Cohesive Craft',
              copy: 'Our world anchors warm off-white garment plates against deep chocolate brown backdrops, softened by baby pink highlights and liquid chrome.',
              icon: <BlossomMotifIcon metallic className="w-5 h-5" />,
            },
            {
              title: 'Accessible Keepsakes',
              copy: 'Every piece in our curated edit is priced between ₹499 and ₹1,999 so sculptural dressing feels playful and joyful.',
              icon: <RibbonBowIcon metallic className="w-5 h-5" />,
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 rounded-2xl bg-[#FAF6F2] text-[#000000] border border-[#D8DFE8] space-y-4 hover:shadow-xl transition-all"
            >
              <div>{pillar.icon}</div>
              <h2 className="font-pixel text-2xl sm:text-3xl text-[#49332E]">{pillar.title}</h2>
              <p className="text-sm text-[#000000]/80 leading-relaxed">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Palette Story — Cohesive Baby Pink Band */}
      <section className="bg-[#E6B8C7] text-[#49332E] py-16 sm:py-20 border-t border-[#D8DFE8]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#49332E] font-semibold">
                Dye House Archive
              </p>
              <h2 className="mt-1 font-pixel text-3xl sm:text-5xl text-[#49332E]">
                The Colours &amp; Chrome We Dress By
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Browse the Rack</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {paletteSwatches.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-2xl overflow-hidden bg-[#FAF6F2] text-[#000000] border border-[#D8DFE8] shadow-sm"
              >
                {swatch.isChrome ? (
                  <div className="h-24 w-full border-b border-[#D8DFE8] bg-chrome-silver pointer-events-none" />
                ) : (
                  <div
                    className="h-24 w-full border-b border-[#D8DFE8]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                )}
                <div className="p-3.5 space-y-1">
                  <p className="font-semibold text-base text-[#49332E]">{swatch.name}</p>
                  <p className="text-[11px] text-[#000000]/75 leading-snug">{swatch.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
