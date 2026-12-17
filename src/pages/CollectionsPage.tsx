import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, GARMENTS } from '../data/catalog';
import { getPathForRoute } from '../data/routes';
import {
  applySeoMetadata,
  getSeoDescriptionForCollection,
  getSeoTitleForCollection,
} from '../data/seoTitles';
import { CollectionSlug } from '../types';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { ProductCard } from '../components/ProductCard';
import { BlossomMotifIcon, StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

interface CollectionsPageProps {
  initialFocus?: CollectionSlug;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ initialFocus }) => {
  const { navigate, syncUrlPath } = useStore();
  const [activeSlug, setActiveSlug] = useState<CollectionSlug | 'all'>(initialFocus || 'all');

  useEffect(() => {
    const activeRoute = {
      view: 'collections' as const,
      focus: activeSlug === 'all' ? undefined : activeSlug,
    };
    syncUrlPath(activeRoute);
    applySeoMetadata(
      getSeoTitleForCollection(activeSlug),
      getSeoDescriptionForCollection(activeSlug),
      { canonicalPath: getPathForRoute(activeRoute), indexable: true },
    );
  }, [activeSlug, syncUrlPath]);

  const visibleCollections =
    activeSlug === 'all'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.slug === activeSlug);

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#362420] border-b border-[#D8DFE8]/25 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] flex items-center gap-2 font-medium">
              <BlossomMotifIcon metallic className="w-4 h-4" />
              <span>Seasonal Worlds</span>
            </p>
            <h1 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#FAF6F2]">
              {activeSlug === 'all'
                ? 'Y2K Fashion Collections & Whimsical Edits'
                : `Y2K Fashion: ${COLLECTIONS.find((c) => c.slug === activeSlug)?.title || 'Collections'}`}
            </h1>
            <p className="mt-2 text-sm text-[#FAF6F2]/80 max-w-2xl">
              Each CLISHQ chapter expresses a distinct silhouette mood—from romantic corsetry to crisp tailoring and playful Y2K pleats.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter collection chapters">
            <button
              type="button"
              aria-pressed={activeSlug === 'all'}
              onClick={() => setActiveSlug('all')}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                activeSlug === 'all'
                  ? 'bg-[#E6B8C7] border border-[#FAF6F2] text-[#49332E] font-semibold'
                  : 'bg-[#49332E] chrome-ring text-[#FAF6F2] hover:bg-[#FAF6F2] hover:text-[#49332E]'
              }`}
            >
              All Chapters
            </button>
            {COLLECTIONS.map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={activeSlug === c.slug}
                onClick={() => setActiveSlug(c.slug)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                  activeSlug === c.slug
                    ? 'bg-[#E6B8C7] border border-[#FAF6F2] text-[#49332E] font-semibold'
                    : 'bg-[#49332E] chrome-ring text-[#FAF6F2] hover:bg-[#FAF6F2] hover:text-[#49332E]'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Chapters */}
      <div className="divide-y divide-[#D8DFE8]/20">
        {visibleCollections.map((col, idx) => {
          const pieces = GARMENTS.filter((g) => g.collection === col.slug);
          // Deliberate cohesive rhythm: Chocolate Brown primary, alternating smoothly with Baby Pink & Off-White
          const sectionTheme =
            idx === 1
              ? { bg: '#E6B8C7', text: '#49332E', body: 'text-[#49332E]/85', accent: 'text-[#49332E]' }
              : idx === 3
                ? { bg: '#FAF6F2', text: '#49332E', body: 'text-[#000000]/80', accent: 'text-[#49332E]' }
                : { bg: '#49332E', text: '#FAF6F2', body: 'text-[#FAF6F2]/85', accent: 'text-[#E6B8C7]' };

          const isDark = sectionTheme.bg === '#49332E';

          return (
            <section
              key={col.slug}
              className="py-16 sm:py-20"
              style={{ backgroundColor: sectionTheme.bg, color: sectionTheme.text }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-[#FFFFFF] p-4 atelier-frame">
                      <OptimizedPicture
                        src={col.image}
                        alt={col.imageAlt}
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="block w-full h-full"
                        imgClassName="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 space-y-5">
                    <span
                      className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold ${sectionTheme.accent}`}
                    >
                      <StarSparkleIcon metallic={isDark} className="w-3.5 h-3.5" />
                      <span>{col.seasonTag}</span>
                    </span>
                    <h2 className="font-pixel text-3xl sm:text-5xl leading-[1.06]">
                      {col.title}
                    </h2>
                    <p className="text-base sm:text-lg font-medium opacity-90">
                      {col.subtitle}
                    </p>
                    <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${sectionTheme.body}`}>
                      {col.description}
                    </p>
                    <p
                      className={`text-xs uppercase tracking-[0.18em] pt-2 font-semibold ${sectionTheme.accent}`}
                    >
                      Material Study: {col.moodNote}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          navigate({ view: 'shop', category: 'all', collection: col.slug })
                        }
                        className={`inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors ${
                          isDark
                            ? 'bg-chrome-silver'
                            : 'bg-[#49332E] text-[#FAF6F2] chrome-ring hover:bg-[#362420]'
                        }`}
                      >
                        <span>Filter in Shop</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Curated Pieces in this Collection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pieces.map((garment) => (
                    <ProductCard key={garment.id} garment={garment} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
