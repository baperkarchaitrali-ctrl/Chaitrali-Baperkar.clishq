import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, GARMENTS, SHEET_IMAGE_ALTS, SHEET_IMAGES } from '../data/catalog';
import { getPathForRoute, getProductPath } from '../data/routes';
import { ProductCard } from '../components/ProductCard';
import { HeroCollagePoster } from '../components/HeroCollagePoster';
import { JournalSection } from '../components/JournalSection';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { StyleAlmanacSection } from '../components/StyleAlmanacSection';
import {
  BlossomMotifIcon,
  StarSparkleIcon,
} from '../components/icons/WhimsicalMotifs';

export const HomePage: React.FC = () => {
  const { navigate } = useStore();

  // Pick 4 balanced New Arrivals across Halters, Mini Skirts, Maxi Skirts, and Handbags
  const newArrivalIds = [
    'moss-fairy-halter',
    'star-patch-denim-mini',
    'pearl-shimmer-tiered',
    'midnight-star-chain-bag',
  ];
  const newArrivals = newArrivalIds
    .map((id) => GARMENTS.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const marqueeItems = [
    'CLISHQ AUTUMN ISSUE · EXPERIMENTAL ARCHIVE',
    'HALTERS, DENIM MINIS, FAIRY MAXIS & HANDBAGS',
    'CURATED PIECES FROM ₹499 TO ₹1,999',
    'COMPLIMENTARY COURIER OVER ₹1,499',
    'DRESSED OUT OF THE ORDINARY',
  ];

  return (
    <div className="bg-[#49332E] text-[#FAF6F2]">
      {/* 1. ASYMMETRICAL FASHION COLLAGE CAMPAIGN POSTER */}
      <HeroCollagePoster />

      {/* Promotional Ribbon Marquee */}
      <div className="bg-[#362420] py-3 overflow-hidden select-none" aria-hidden="true">
        <div className="chrome-hairline w-full mb-3" />
        <div className="animate-clishq-marquee items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((phrase, idx) => (
            <div
              key={`${phrase}-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6F2]/90"
            >
              <span>{phrase}</span>
              <StarSparkleIcon metallic className="w-3 h-3" />
            </div>
          ))}
        </div>
        <div className="chrome-hairline w-full mt-3" />
      </div>

      {/* 2. NEW ARRIVALS — Sits on Dominant Chocolate Brown Canvas */}
      <section id="section-new-arrivals" className="bg-[#49332E] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] flex items-center gap-2">
              <StarSparkleIcon metallic className="w-3.5 h-3.5" />
              <span>Fresh Drop · Selected Highlights</span>
            </p>
            <h2 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#FAF6F2]">
              New Arrivals
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF6F2] chrome-ring px-4 py-2 rounded-full hover:bg-[#FAF6F2] hover:text-[#49332E] transition-colors cursor-pointer self-start sm:self-auto font-medium"
          >
            <span>View All 27 Pieces</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((garment) => (
            <ProductCard key={garment.id} garment={garment} />
          ))}
        </div>
      </section>

      {/* 3. COLLECTIONS — Cohesive Secondary Section in Baby Pink */}
      <section id="section-collections" className="bg-[#E6B8C7] text-[#49332E] py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#49332E] flex items-center gap-2 font-medium">
                <BlossomMotifIcon className="w-4 h-4 text-[#49332E]" />
                <span>Seasonal Worlds</span>
              </p>
              <h2 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#49332E]">
                Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'collections' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer self-start md:self-auto font-semibold"
            >
              <span>All Collections</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLECTIONS.map((col, idx) => {
              const targetPath = getPathForRoute({ view: 'collections', focus: col.slug });
              return (
                <a
                  key={col.slug}
                  href={targetPath}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate({ view: 'collections', focus: col.slug });
                    }
                  }}
                  className="group rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-5 bg-[#FAF6F2] border border-[#D8DFE8] cursor-pointer hover:shadow-2xl hover:-translate-y-0.5 transition-all"
                >
                  <div className="sm:col-span-2 aspect-[4/3] sm:aspect-auto bg-[#FFFFFF] p-3 overflow-hidden border-b sm:border-b-0 sm:border-r border-[#D8DFE8]">
                    <OptimizedPicture
                      src={col.image}
                      alt={col.imageAlt}
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-3 p-6 flex flex-col justify-between gap-4 text-[#49332E]">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#49332E]/85">
                        0{idx + 1} · {col.seasonTag}
                      </span>
                      <h3 className="mt-1.5 font-pixel text-2xl sm:text-[1.75rem] leading-[1.12] text-[#49332E]">
                        {col.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#000000]/85">
                        {col.subtitle}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold pt-3 border-t border-[#D8DFE8] text-[#49332E]">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LOOKBOOK — Returns to Dominant Chocolate Brown Canvas */}
      <section id="section-lookbook" className="bg-[#49332E] py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] flex items-center gap-2">
                <StarSparkleIcon metallic className="w-3.5 h-3.5" />
                <span>Editorial Zine · Asymmetric Spreads</span>
              </p>
              <h2 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#FAF6F2]">
                Lookbook
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'lookbook' })}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF6F2] chrome-ring px-4 py-2 rounded-full hover:bg-[#FAF6F2] hover:text-[#49332E] cursor-pointer self-start md:self-auto font-medium transition-colors"
            >
              <span>Open Full Lookbook</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Tall Portrait Editorial Sheet */}
            <a
              href="/y2k-lookbook"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate({ view: 'lookbook' });
                }
              }}
              className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#FAF6F2] p-3 atelier-frame flex flex-col justify-between cursor-pointer group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#FFFFFF] rounded-2xl">
                <OptimizedPicture
                  src={SHEET_IMAGES.maxis}
                  alt={SHEET_IMAGE_ALTS.maxis}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3 px-2 flex items-center justify-between text-xs text-[#49332E]">
                <span className="font-medium text-sm sm:text-base">Spread 01 · Tiered &amp; Draped Maxis</span>
                <span className="uppercase tracking-wider text-[10px] font-semibold text-[#49332E]">
                  Shop Sheet <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>

            {/* Right Asymmetric Composition */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 flex-1">
                {/* Medium Upright Look */}
                <a
                  href={getProductPath('berry-ruched-halter')}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate({ view: 'product', productId: 'berry-ruched-halter' });
                    }
                  }}
                  className="sm:col-span-7 rounded-3xl overflow-hidden bg-[#FAF6F2] p-3 border border-[#D8DFE8] hover:border-[#FFFFFF] transition-colors cursor-pointer group flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#FFFFFF] rounded-2xl">
                    <OptimizedPicture
                      src={SHEET_IMAGES.halters}
                      alt={SHEET_IMAGE_ALTS.halters}
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="pt-3 px-1 font-medium text-sm sm:text-base text-[#49332E]">
                    Spread 02 · Mesh &amp; Paisley Halters
                  </p>
                </a>

                {/* Editorial Pull Quote Card */}
                <div className="sm:col-span-5 rounded-3xl bg-[#362420] text-[#FAF6F2] p-6 flex flex-col justify-between chrome-ring">
                  <a
                    href={getProductPath('silver-bow-barrette-set')}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate({ view: 'product', productId: 'silver-bow-barrette-set' });
                      }
                    }}
                    className="block rounded-2xl bg-[#FFFFFF] p-2.5 aspect-[4/3] overflow-hidden cursor-pointer border border-[#D8DFE8]"
                  >
                    <span className="sr-only">Inspect Silver Satin-Finish Bow Clip Duo: </span>
                    <OptimizedPicture
                      src={SHEET_IMAGES.clips}
                      alt={SHEET_IMAGE_ALTS.clips}
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-contain"
                    />
                  </a>
                  <div className="pt-4 space-y-2.5">
                    <p className="font-pixel text-lg sm:text-xl text-[#E6B8C7] leading-snug">
                      “Dressed in chocolate brown, star denim, and liquid silver.”
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'lookbook' })}
                      className="text-[11px] uppercase tracking-[0.18em] text-[#FAF6F2] hover:text-[#E6B8C7] cursor-pointer transition-colors"
                    >
                      Explore 4 Spreads <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Wide Lower Spread Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <a
                  href="/y2k-denim-mini-skirts"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate({ view: 'shop', category: 'mini-skirts', collection: 'all' });
                    }
                  }}
                  className="rounded-2xl bg-[#FAF6F2] border border-[#D8DFE8] p-4 flex items-center gap-4 cursor-pointer hover:border-[#FFFFFF] hover:shadow-xl transition-all"
                >
                  <div className="w-24 h-24 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] p-1.5 shrink-0 overflow-hidden">
                    <OptimizedPicture
                      src={SHEET_IMAGES.minis}
                      alt={SHEET_IMAGE_ALTS.minis}
                      sizes="96px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#49332E]/85 font-semibold">
                      Y2K Denim Edit
                    </span>
                    <h3 className="mt-1 font-medium text-lg text-[#49332E]">Belted Mini Skirts</h3>
                    <p className="text-xs text-[#000000]/80 mt-1 tabular-nums">₹1,099 – ₹1,299 <span aria-hidden="true">→</span></p>
                  </div>
                </a>

                <a
                  href="/y2k-vintage-handbags"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate({ view: 'shop', category: 'handbags', collection: 'all' });
                    }
                  }}
                  className="rounded-2xl bg-[#FAF6F2] border border-[#D8DFE8] p-4 flex items-center gap-4 cursor-pointer hover:border-[#FFFFFF] hover:shadow-xl transition-all"
                >
                  <div className="w-24 h-24 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] p-1.5 shrink-0 overflow-hidden">
                    <OptimizedPicture
                      src={SHEET_IMAGES.bags}
                      alt={SHEET_IMAGE_ALTS.bags}
                      sizes="96px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#49332E]/85 font-semibold">
                      After Hours Carryalls
                    </span>
                    <h3 className="mt-1 font-medium text-lg text-[#49332E]">Studded &amp; Slouch Bags</h3>
                    <p className="text-xs text-[#000000]/80 mt-1 tabular-nums">₹1,799 – ₹1,999 <span aria-hidden="true">→</span></p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE CLISHQ JOURNAL — Editorial Blog Section in Baby Pink */}
      <JournalSection />

      {/* 6. THE CLISHQ STYLE ALMANAC — Editorial Q&A Guide on Chocolate Brown */}
      <StyleAlmanacSection />

      {/* 7. ABOUT US — Cohesive Secondary Section in Off-White */}
      <section id="section-about" className="bg-[#FAF6F2] text-[#49332E] py-16 sm:py-22 border-t border-[#D8DFE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FFFFFF] atelier-frame p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#49332E] font-semibold">
                <StarSparkleIcon className="w-3.5 h-3.5 text-[#E6B8C7]" />
                <span>About Us · The Clishq Direction</span>
              </div>
              <h2 className="font-pixel text-2xl sm:text-4xl text-[#49332E] leading-[1.12]">
                Whimsical Y2K spirit shaped with vintage editorial poise.
              </h2>
              <p className="text-sm sm:text-base text-[#000000]/80 leading-relaxed max-w-2xl">
                Clishq is an independent fashion label built around expressive dressing—grounding rich chocolate brown tailoring with soft baby pink moments, off-white atelier plates, and reflective silver accents. Every halter, low-rise mini skirt, tiered maxi, and silver clip is chosen to feel playful, sculptural, and distinctly out of the ordinary.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'about' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer"
                >
                  <span>Our Brand Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <a
                href={getProductPath('foldover-pleat-mini')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate({ view: 'product', productId: 'foldover-pleat-mini' });
                  }
                }}
                className="rounded-2xl bg-[#FFFFFF] border border-[#D8DFE8] hover:border-[#49332E] transition-colors p-2.5 aspect-square overflow-hidden cursor-pointer"
              >
                <span className="sr-only">Shop Ivory Fold-Over Pleated Mini: </span>
                <OptimizedPicture
                  src="/assets/products/mini_pleated_foldover.jpg"
                  alt="Heather grey box-pleated Y2K mini skirt with ivory ribbed fold-over waist and miniature side buckles"
                  sizes="(max-width: 640px) 42vw, 210px"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-contain"
                />
              </a>
              <a
                href={getProductPath('mulberry-beaded-halter')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate({ view: 'product', productId: 'mulberry-beaded-halter' });
                  }
                }}
                className="rounded-2xl bg-[#FFFFFF] border border-[#D8DFE8] hover:border-[#49332E] transition-colors p-2.5 aspect-square overflow-hidden cursor-pointer"
              >
                <span className="sr-only">Shop Mulberry Beaded Plunge Halter: </span>
                <OptimizedPicture
                  src="/assets/products/top_mulberry_beaded.jpg"
                  alt="Deep wine-mulberry georgette plunge halter top with floral sequin beadwork styled on a white mannequin"
                  sizes="(max-width: 640px) 42vw, 210px"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
