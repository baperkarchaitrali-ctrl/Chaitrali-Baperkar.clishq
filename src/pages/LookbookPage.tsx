import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_SPREADS, formatRupees, getGarmentById } from '../data/catalog';
import { getProductPath } from '../data/routes';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { RibbonBowIcon, StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

export const LookbookPage: React.FC = () => {
  const { navigate, addToBag } = useStore();
  const [openLookId, setOpenLookId] = useState<string>(LOOKBOOK_SPREADS[0].id);

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      {/* Magazine Masthead */}
      <section className="bg-[#362420] border-b border-[#D8DFE8]/25 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-press text-[9px] uppercase tracking-[0.14em] text-[#E6B8C7]">
              <RibbonBowIcon metallic className="w-4 h-4" />
              <span>CLISHQ Digital Zine · Autumn / Winter</span>
            </div>
            <h1 className="mt-3 font-pixel text-4xl sm:text-5xl text-[#FAF6F2]">
              Y2K Fashion Campaign Lookbook
            </h1>
          </div>
          <p className="text-sm text-[#FAF6F2]/80 max-w-md">
            Four editorial spreads styled in chocolate brown salons, baby pink suites, and warm off-white gallery light. Click any piece inside a look to inspect or add to your bag.
          </p>
        </div>
      </section>

      {/* Editorial Spreads — Cohesive Chocolate / Baby Pink / Off-White Rhythm */}
      <div>
        {LOOKBOOK_SPREADS.map((spread, index) => {
          const isChocolate = spread.surfaceBg === '#49332E';
          const isPink = spread.surfaceBg === '#E6B8C7';
          const isExpanded = openLookId === spread.id;

          return (
            <article
              key={spread.id}
              className="py-16 sm:py-24 border-b border-[#D8DFE8]/25"
              style={{ backgroundColor: spread.surfaceBg, color: spread.surfaceText }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="rounded-3xl overflow-hidden atelier-frame bg-[#FFFFFF] p-3 aspect-[4/5] shadow-xl relative">
                      <OptimizedPicture
                        src={spread.image}
                        alt={spread.imageAlt}
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="block w-full h-full"
                        imgClassName="w-full h-full object-contain"
                      />
                      <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-xl bg-[#362420] text-[#FAF6F2] chrome-ring text-xs tracking-wider flex items-center justify-between">
                        <span>{spread.photographerNote}</span>
                        <StarSparkleIcon metallic className="w-3.5 h-3.5 shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Copy & Shop This Look Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      className={`font-press text-[9px] uppercase tracking-[0.14em] ${
                        isChocolate ? 'text-[#E6B8C7]' : 'text-[#49332E]'
                      }`}
                    >
                      {spread.issueNumber}
                    </div>

                    <h2 className="font-pixel text-3xl sm:text-5xl leading-[1.06]">
                      {spread.title}
                    </h2>

                    <p
                      className={`text-lg sm:text-xl font-medium ${
                        isChocolate ? 'text-[#FAF6F2]/95' : 'text-[#000000]'
                      }`}
                    >
                      {spread.headline}
                    </p>

                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isChocolate ? 'text-[#FAF6F2]/85' : 'text-[#000000]/80'
                      }`}
                    >
                      {spread.editorialCopy}
                    </p>

                    <blockquote
                      className={`py-4 px-5 rounded-2xl font-pixel text-lg sm:text-xl leading-snug ${
                        isChocolate
                          ? 'bg-[#362420] text-[#E6B8C7] border border-[#D8DFE8]/45'
                          : isPink
                          ? 'bg-[#FAF6F2] text-[#49332E] border border-[#D8DFE8]'
                          : 'bg-[#E6B8C7]/45 text-[#49332E] border border-[#D8DFE8]'
                      }`}
                    >
                      {spread.pullQuote}
                    </blockquote>

                    {/* Shop This Look Toggle & List */}
                    <div className="pt-2 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setOpenLookId(isExpanded ? '' : spread.id)}
                          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors ${
                            isChocolate
                              ? 'bg-chrome-silver'
                              : 'bg-[#49332E] text-[#FAF6F2] chrome-ring hover:bg-[#362420]'
                          }`}
                        >
                          <span>{isExpanded ? 'Hide Look Pieces' : 'Shop This Look'}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="space-y-2.5 pt-2">
                          {spread.garmentIds.map((gid) => {
                            const g = getGarmentById(gid);
                            if (!g) return null;
                            const firstColor = g.colors[0];
                            const defaultSize = g.sizes.includes('S') ? 'S' : g.sizes[0];
                            return (
                              <div
                                key={g.id}
                                className={`flex items-center justify-between gap-4 p-3 rounded-xl border ${
                                  isChocolate
                                    ? 'bg-[#362420] border-[#D8DFE8]/40 text-[#FAF6F2]'
                                    : 'bg-[#FFFFFF] border-[#D8DFE8] text-[#000000]'
                                }`}
                              >
                                <a
                                  href={getProductPath(g.id)}
                                  onClick={(e) => {
                                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                      e.preventDefault();
                                      navigate({ view: 'product', productId: g.id });
                                    }
                                  }}
                                  className="flex items-center gap-3 min-w-0 cursor-pointer flex-1 group"
                                >
                                  <div className="w-12 h-14 rounded-lg shrink-0 overflow-hidden bg-[#FFFFFF] border border-[#D8DFE8] p-0.5">
                                    <OptimizedPicture
                                      src={g.primaryImage}
                                      alt={g.imageAlt}
                                      sizes="56px"
                                      className="block w-full h-full"
                                      imgClassName={`w-full h-full ${
                                        g.studioPlate ? 'object-contain' : 'object-cover'
                                      }`}
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <p
                                      className={`font-medium text-base truncate group-hover:underline ${
                                        isChocolate ? 'text-[#FAF6F2]' : 'text-[#49332E]'
                                      }`}
                                    >
                                      {g.name}
                                    </p>
                                    <p
                                      className={`text-xs tabular-nums ${
                                        isChocolate ? 'text-[#E6B8C7]' : 'text-[#000000]/80'
                                      }`}
                                    >
                                      {formatRupees(g.price)} · {firstColor.name}
                                    </p>
                                  </div>
                                </a>
                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    aria-label={`Add ${g.name} size ${defaultSize} to shopping bag`}
                                    onClick={() =>
                                      void addToBag(
                                        g,
                                        defaultSize,
                                        firstColor.name,
                                        firstColor.hex,
                                        1,
                                      )
                                    }
                                    className={`px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                                      isChocolate
                                        ? 'bg-[#E6B8C7] text-[#49332E] hover:bg-[#FAF6F2]'
                                        : 'bg-[#49332E] text-[#FAF6F2] hover:bg-[#E6B8C7] hover:text-[#49332E]'
                                    }`}
                                  >
                                    Add · {defaultSize}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
