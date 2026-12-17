import React, { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus, Ruler, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  GARMENTS,
  SIZE_GUIDE_ROWS,
  formatRupees,
  getCollectionMeta,
  getGarmentById,
} from '../data/catalog';
import { ClothingSize } from '../types';
import { GarmentVisual } from '../components/GarmentVisual';
import { ProductCard } from '../components/ProductCard';
import {
  AtelierBagIcon,
  StarSparkleIcon,
  WishHeartIcon,
} from '../components/icons/WhimsicalMotifs';

interface ProductDetailPageProps {
  productId: string;
}

type GalleryViewMode = 'editorial' | 'alternate' | 'sketch' | 'fabric';

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const { navigate, addToBag, toggleWishlist, isWishlisted, setBagOpen } = useStore();

  const garment = getGarmentById(productId) || GARMENTS[0];
  const collectionMeta = getCollectionMeta(garment.collection);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ClothingSize>(
    garment.sizes.includes('S') ? 'S' : garment.sizes[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<GalleryViewMode>('editorial');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [unitSystem, setUnitSystem] = useState<'in' | 'cm'>('in');

  // Reset selections when navigating between products
  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(garment.sizes.includes('S') ? 'S' : garment.sizes[0]);
    setQuantity(1);
    setViewMode('editorial');
  }, [garment]);

  useEffect(() => {
    if (!sizeGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSizeGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeGuideOpen]);

  const activeColor = garment.colors[selectedColorIdx] || garment.colors[0];
  const wishlisted = isWishlisted(garment.id);

  const related = GARMENTS.filter(
    (g) => g.id !== garment.id && (g.collection === garment.collection || g.category === garment.category),
  ).slice(0, 3);

  const galleryTabs: { mode: GalleryViewMode; label: string }[] = [
    { mode: 'editorial', label: garment.studioPlate ? 'Product View' : 'Editorial' },
    { mode: 'alternate', label: garment.studioPlate ? 'Style Sheet' : 'Second Look' },
    { mode: 'sketch', label: 'Silhouette Plate' },
    { mode: 'fabric', label: 'Fabric & Trim' },
  ];

  const handleAddToBag = async () => {
    await addToBag(garment, selectedSize, activeColor.name, activeColor.hex, quantity);
    setBagOpen(true);
  };

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <button
          type="button"
          onClick={() => navigate({ view: 'shop', category: garment.category, collection: 'all' })}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF6F2] chrome-ring bg-[#362420] hover:bg-[#FAF6F2] hover:text-[#49332E] px-4 py-2 rounded-full mb-8 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Wardrobe</span>
        </button>

        {/* Main Product Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Multi-View Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-3xl overflow-hidden atelier-frame aspect-[4/5] bg-[#FFFFFF] relative">
              <GarmentVisual
                garment={garment}
                activeColor={activeColor}
                viewMode={viewMode}
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="w-full h-full"
              />
              {garment.badge && (
                <div
                  className={`absolute top-4 left-4 px-3 py-1.5 font-press text-[8px] uppercase tracking-[0.1em] rounded-sm flex items-center gap-1.5 border ${
                    garment.badge === 'New Arrival'
                      ? 'bg-[#E6B8C7] border-[#49332E]/25 text-[#49332E]'
                      : 'bg-[#49332E] border-[#D8DFE8] text-[#FAF6F2]'
                  }`}
                >
                  <StarSparkleIcon
                    metallic={garment.badge !== 'New Arrival'}
                    className={`w-2.5 h-2.5 ${
                      garment.badge === 'New Arrival' ? 'text-[#49332E]' : ''
                    }`}
                  />
                  <span>{garment.badge}</span>
                </div>
              )}
            </div>

            {/* Thumbnail View Switcher */}
            <div role="group" aria-label="Product gallery views" className="grid grid-cols-4 gap-2 sm:gap-3">
              {galleryTabs.map((tab) => {
                const active = viewMode === tab.mode;
                return (
                  <button
                    key={tab.mode}
                    type="button"
                    aria-pressed={active}
                    aria-label={`View ${tab.label.toLowerCase()} for ${garment.name}`}
                    onClick={() => setViewMode(tab.mode)}
                    className={`group rounded-2xl overflow-hidden border transition-all cursor-pointer text-left ${
                      active
                        ? 'border-[#FAF6F2] ring-2 ring-[#E6B8C7] bg-[#FAF6F2]'
                        : 'border-[#D8DFE8]/70 bg-[#FAF6F2] hover:border-[#FFFFFF]'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#FFFFFF]">
                      <GarmentVisual
                        garment={garment}
                        activeColor={activeColor}
                        viewMode={tab.mode}
                        decorative
                        sizes="160px"
                        className="w-full h-full"
                      />
                    </div>
                    <div
                      className={`px-1.5 sm:px-2.5 py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.08em] sm:tracking-[0.14em] text-center truncate ${
                        active
                          ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                          : 'text-[#49332E]'
                      }`}
                    >
                      {tab.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Garment Details, Size & Colour Controls */}
          <div className="lg:col-span-5 bg-[#FAF6F2] text-[#000000] rounded-3xl border border-[#D8DFE8] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="space-y-2 border-b border-[#49332E]/15 pb-5">
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'collections', focus: garment.collection })
                }
                className="text-xs uppercase tracking-[0.22em] text-[#49332E] hover:bg-[#E6B8C7]/45 px-2 py-0.5 rounded-full -ml-2 cursor-pointer transition-colors"
              >
                {collectionMeta.title}
              </button>
              <div className="flex items-start justify-between gap-4">
                <h1 className="font-pixel text-2xl sm:text-3xl text-[#49332E] leading-tight">
                  <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#49332E]/85 mb-1">
                    Y2K Fashion
                  </span>
                  {garment.name}
                </h1>
                <span className="font-semibold text-2xl text-[#000000] tabular-nums shrink-0 mt-3">
                  {formatRupees(garment.price)}
                </span>
              </div>
              <p className="text-sm font-medium text-[#49332E]/85">
                {garment.tagline}
              </p>
            </div>

            <p className="text-sm text-[#000000]/85 leading-relaxed">
              {garment.description}
            </p>

            {/* Colour Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#49332E] font-semibold">
                  Colourway
                </span>
                <span className="text-[#000000] font-medium">
                  {activeColor.name} · {activeColor.finish}
                </span>
              </div>
              <div role="group" aria-label="Select colourway" className="flex flex-wrap items-center gap-3">
                {garment.colors.map((color, idx) => {
                  const selected = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs transition-all cursor-pointer ${
                        selected
                          ? 'border-[#49332E] bg-[#E6B8C7] text-[#49332E] font-semibold'
                          : 'border-[#49332E]/25 bg-[#FFFFFF] text-[#49332E] hover:border-[#49332E]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-full border border-[#49332E]/40"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide Modal Trigger */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#49332E] font-semibold">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#49332E] hover:text-[#000000] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Atelier Size Guide</span>
                </button>
              </div>
              <div role="group" aria-label="Select size" className="flex flex-wrap gap-2">
                {garment.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#E6B8C7] border-[#49332E] text-[#49332E]'
                          : 'bg-[#FFFFFF] text-[#49332E] border-[#49332E]/25 hover:border-[#49332E]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-[#49332E]/35 bg-[#FFFFFF] px-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#49332E] hover:text-[#000000] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="px-3 text-sm text-[#000000] tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="p-2.5 text-[#49332E] hover:text-[#000000] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void handleAddToBag()}
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 py-3.5 px-5 sm:px-6 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer"
                >
                  <AtelierBagIcon className="w-4 h-4 text-[#E6B8C7] shrink-0" />
                  <span>Add to Bag · {formatRupees(garment.price * quantity)}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  void toggleWishlist(garment, activeColor.name, selectedSize)
                }
                className={`w-full py-3 rounded-full border text-xs uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#E6B8C7] border-[#49332E] text-[#49332E] font-semibold'
                    : 'border-[#49332E]/35 bg-[#FFFFFF] text-[#49332E] hover:bg-[#E6B8C7]/35 hover:border-[#49332E]'
                }`}
              >
                <WishHeartIcon className="w-4 h-4" filled={wishlisted} />
                <span>{wishlisted ? 'Saved to Wardrobe Wishlist' : 'Save to Wishlist'}</span>
              </button>
            </div>

            {/* Fabric, Fit & Care Notes */}
            <div className="pt-4 border-t border-[#49332E]/15 space-y-3 text-xs leading-relaxed">
              <div>
                <span className="uppercase tracking-[0.18em] text-[#49332E] font-semibold block mb-0.5">
                  Fabric & Composition
                </span>
                <p className="text-[#000000]/80">{garment.fabricNotes}</p>
              </div>
              <div>
                <span className="uppercase tracking-[0.18em] text-[#49332E] font-semibold block mb-0.5">
                  Fit & Tailoring
                </span>
                <p className="text-[#000000]/80">{garment.fitNotes}</p>
              </div>
              <div>
                <span className="uppercase tracking-[0.18em] text-[#49332E] font-semibold block mb-0.5">
                  Care Ritual
                </span>
                <p className="text-[#000000]/80">{garment.careNotes}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {related.length > 0 && (
          <section className="mt-24 pt-12 border-t border-[#D8DFE8]/25">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] font-semibold">
                  Pair With
                </p>
                <h2 className="mt-1 font-pixel text-3xl sm:text-4xl text-[#FAF6F2]">
                  From the Same Universe
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} garment={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interactive Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-xs"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="relative z-10 max-w-2xl w-full bg-[#FAF6F2] text-[#000000] rounded-3xl atelier-frame p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#49332E] font-semibold">
                  Fit &amp; Measurements
                </p>
                <h2 id="size-guide-title" className="mt-1 font-pixel text-2xl sm:text-3xl text-[#49332E]">
                  CLISHQ Size Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-2 text-[#49332E] hover:bg-[#E6B8C7]/45 rounded-full cursor-pointer transition-colors"
                aria-label="Close size guide"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 flex-wrap">
              <p className="text-xs text-[#000000]/80">
                Body measurements for fitted bodices, tailored blazers, and waisted skirts.
              </p>
              <div
                role="group"
                aria-label="Measurement unit"
                className="inline-flex rounded-full bg-[#FFFFFF] p-1 border border-[#D8DFE8]"
              >
                <button
                  type="button"
                  aria-pressed={unitSystem === 'in'}
                  onClick={() => setUnitSystem('in')}
                  className={`px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${
                    unitSystem === 'in'
                      ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                      : 'text-[#49332E]'
                  }`}
                >
                  Inches
                </button>
                <button
                  type="button"
                  aria-pressed={unitSystem === 'cm'}
                  onClick={() => setUnitSystem('cm')}
                  className={`px-3 py-1 rounded-full text-xs cursor-pointer transition-colors ${
                    unitSystem === 'cm'
                      ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                      : 'text-[#49332E]'
                  }`}
                >
                  CM
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-[#D8DFE8] text-[#49332E] uppercase tracking-wider">
                    <th className="py-3 pr-3">Size</th>
                    <th className="py-3 px-3">US</th>
                    <th className="py-3 px-3">UK / EU</th>
                    <th className="py-3 px-3">Bust</th>
                    <th className="py-3 px-3">Waist</th>
                    <th className="py-3 pl-3">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8DFE8]">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size} className="hover:bg-[#E6B8C7]/25">
                      <td className="py-3 pr-3 font-semibold text-[#49332E]">{row.size}</td>
                      <td className="py-3 px-3">{row.us}</td>
                      <td className="py-3 px-3">{row.ukEu}</td>
                      <td className="py-3 px-3">
                        {unitSystem === 'in' ? row.bustIn : `${row.bustCm} cm`}
                      </td>
                      <td className="py-3 px-3">
                        {unitSystem === 'in' ? row.waistIn : `${row.waistCm} cm`}
                      </td>
                      <td className="py-3 pl-3">
                        {unitSystem === 'in' ? row.hipIn : `${row.hipCm} cm`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
