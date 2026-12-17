import React, { useEffect, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  CLOTHING_CATEGORIES,
  COLLECTIONS,
  GARMENTS,
} from '../data/catalog';
import { getPathForRoute } from '../data/routes';
import {
  applySeoMetadata,
  getSeoDescriptionForShopFilters,
  getSeoTitleForShopFilters,
} from '../data/seoTitles';
import { ClothingCategory, CollectionSlug } from '../types';
import { ProductCard } from '../components/ProductCard';
import { StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

interface ShopPageProps {
  initialCategory?: ClothingCategory | 'all';
  initialCollection?: CollectionSlug | 'all';
  initialLabelFilter?: 'all' | 'New Arrival' | 'Best Seller';
}

type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'newest';
type LabelFilter = 'all' | 'New Arrival' | 'Best Seller';
type PriceBand = 'all' | 'under-999' | '1000-1499' | '1500-2000';

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'all',
  initialCollection = 'all',
  initialLabelFilter = 'all',
}) => {
  const { navigate, syncUrlPath } = useStore();
  const [category, setCategory] = useState<ClothingCategory | 'all'>(initialCategory);
  const [collection, setCollection] = useState<CollectionSlug | 'all'>(initialCollection);
  const [labelFilter, setLabelFilter] = useState<LabelFilter>(initialLabelFilter);
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  useEffect(() => {
    const activeRoute = { view: 'shop' as const, category, collection, labelFilter };
    syncUrlPath(activeRoute);
    applySeoMetadata(
      getSeoTitleForShopFilters(category, collection, labelFilter),
      getSeoDescriptionForShopFilters(category, collection, labelFilter),
      { canonicalPath: getPathForRoute(activeRoute), indexable: true },
    );
  }, [category, collection, labelFilter, syncUrlPath]);

  const filteredGarments = useMemo(() => {
    const list = GARMENTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (collection !== 'all' && item.collection !== collection) return false;
      if (labelFilter !== 'all' && item.badge !== labelFilter) return false;
      if (priceBand === 'under-999' && item.price > 999) return false;
      if (priceBand === '1000-1499' && (item.price < 1000 || item.price > 1499)) return false;
      if (priceBand === '1500-2000' && (item.price < 1500 || item.price > 2000)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') {
        const aNew = a.badge === 'New Arrival' ? 0 : 1;
        const bNew = b.badge === 'New Arrival' ? 0 : 1;
        if (aNew !== bNew) return aNew - bNew;
      }
      return a.featuredRank - b.featuredRank;
    });
  }, [category, collection, labelFilter, priceBand, sortBy]);

  const shopHeading = useMemo(() => {
    if (labelFilter === 'New Arrival') return 'Y2K Fashion New Arrivals Drop';
    if (labelFilter === 'Best Seller') return 'Y2K Fashion Best Sellers & Fan Favorites';
    if (category === 'tops-corsets') return 'Y2K Fashion Halters & Fitted Tops';
    if (category === 'mini-skirts') return 'Y2K Fashion Denim & Pleated Mini Skirts';
    if (category === 'maxi-skirts') return 'Y2K Fashion Whimsical Fairy Maxi Skirts';
    if (category === 'handbags') return 'Y2K Fashion Vintage Bags & Crescent Hobos';
    if (category === 'hair-clips') return 'Y2K Fashion Star-Inspired Hair Clips';
    if (collection !== 'all') {
      const col = COLLECTIONS.find((c) => c.slug === collection);
      if (col) return `Y2K Fashion: ${col.title}`;
    }
    return 'Y2K Fashion & Whimsical Wardrobe Archive';
  }, [category, collection, labelFilter]);

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      {/* Editorial Header Band */}
      <section className="bg-[#362420] border-b border-[#D8DFE8]/25 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] flex items-center gap-2 font-medium">
              <StarSparkleIcon metallic className="w-3.5 h-3.5" />
              <span>Atelier Wardrobe · ₹499 to ₹2,000</span>
            </p>
            <h1 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#FAF6F2]">
              {shopHeading}
            </h1>
            <p className="mt-2 text-sm text-[#FAF6F2]/80 max-w-xl">
              Explore Y2K halters, denim &amp; pleated minis, fairy maxi skirts, leatherette handbags, and silver hair clips. Hover any card to preview the full collection sheet.
            </p>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-[#E6B8C7] font-medium tabular-nums self-start md:self-auto">
            Showing {filteredGarments.length} {filteredGarments.length === 1 ? 'Piece' : 'Pieces'}
          </div>
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section aria-label="Wardrobe filters and catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <h2 className="sr-only">Filter and Browse Garments</h2>
        {/* Category Tabs */}
        <div role="group" aria-label="Filter by garment category" className="flex flex-wrap gap-2">
          {CLOTHING_CATEGORIES.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E6B8C7] text-[#49332E] border border-[#FAF6F2] font-semibold'
                    : 'bg-[#362420] text-[#FAF6F2] chrome-ring hover:bg-[#FAF6F2] hover:text-[#49332E]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Collection + Badge + Price + Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#D8DFE8]/25">
          <div role="group" aria-label="Filter by chapter" className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#E6B8C7] font-semibold mr-1">
              Chapter:
            </span>
            <button
              type="button"
              aria-pressed={collection === 'all'}
              onClick={() => setCollection('all')}
              className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                collection === 'all'
                  ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                  : 'text-[#FAF6F2]/85 hover:bg-[#FAF6F2]/10 hover:text-[#FAF6F2]'
              }`}
            >
              All Chapters
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                aria-pressed={collection === col.slug}
                onClick={() => setCollection(col.slug)}
                className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                  collection === col.slug
                    ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                    : 'text-[#FAF6F2]/85 hover:bg-[#FAF6F2]/10 hover:text-[#FAF6F2]'
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="shop-price-filter" className="sr-only">
              Filter by rupee price range
            </label>
            <select
              id="shop-price-filter"
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value as PriceBand)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-full bg-[#FAF6F2] border border-[#D8DFE8] text-xs text-[#49332E] focus:border-[#E6B8C7]"
            >
              <option value="all">Price: ₹499 – ₹2,000</option>
              <option value="under-999">₹499 – ₹999</option>
              <option value="1000-1499">₹1,000 – ₹1,499</option>
              <option value="1500-2000">₹1,500 – ₹2,000</option>
            </select>

            <label htmlFor="shop-label-filter" className="sr-only">
              Filter by release badge
            </label>
            <select
              id="shop-label-filter"
              value={labelFilter}
              onChange={(e) => setLabelFilter(e.target.value as LabelFilter)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-full bg-[#FAF6F2] border border-[#D8DFE8] text-xs text-[#49332E] focus:border-[#E6B8C7]"
            >
              <option value="all">All Releases</option>
              <option value="New Arrival">New Arrivals Only</option>
              <option value="Best Seller">Best Sellers Only</option>
            </select>

            <label htmlFor="shop-sort-order" className="sr-only">
              Sort garments
            </label>
            <select
              id="shop-sort-order"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-full bg-[#FAF6F2] border border-[#D8DFE8] text-xs text-[#49332E] focus:border-[#E6B8C7]"
            >
              <option value="curated">Sort: Atelier Curated</option>
              <option value="newest">Sort: Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Editorial Catalogue Grid */}
        {filteredGarments.length === 0 ? (
          <div className="py-20 text-center bg-[#FAF6F2] rounded-2xl border border-[#D8DFE8] space-y-4">
            <p className="font-pixel text-2xl sm:text-3xl text-[#49332E]">
              No pieces match this exact filter combination
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setCollection('all');
                setLabelFilter('all');
                setPriceBand('all');
                navigate({ view: 'shop', category: 'all', collection: 'all' });
              }}
              className="px-6 py-2.5 rounded-full bg-[#49332E] text-[#FAF6F2] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer"
            >
              Reset Wardrobe Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pb-14">
            {filteredGarments.map((garment, idx) => (
              <div
                key={garment.id}
                className={idx === 0 && filteredGarments.length >= 4 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <ProductCard
                  garment={garment}
                  featured={idx === 0 && filteredGarments.length >= 4}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
