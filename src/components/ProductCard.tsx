import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Garment } from '../types';
import { useStore } from '../context/StoreContext';
import { formatRupees, getCollectionMeta } from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';
import { StarSparkleIcon, WishHeartIcon } from './icons/WhimsicalMotifs';

interface ProductCardProps {
  garment: Garment;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ garment, featured = false }) => {
  const { navigate, addToBag, toggleWishlist, isWishlisted } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const activeColor = garment.colors[selectedColorIdx] || garment.colors[0];
  const collectionMeta = getCollectionMeta(garment.collection);
  const wishlisted = isWishlisted(garment.id);

  const defaultSize = garment.sizes.includes('S') ? 'S' : garment.sizes[0];
  const rating = garment.rating ?? (garment.badge === 'Best Seller' ? 4.9 : 4.8);
  const reviewCount = garment.reviewCount ?? (18 + (garment.featuredRank % 24));

  return (
    <article
      className="group flex flex-col bg-[#FAF6F2] rounded-2xl overflow-hidden border border-[#D8DFE8] transition-all duration-300 hover:border-[#FFFFFF] hover:-translate-y-0.5 hover:shadow-2xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Visual Frame with Subtle Hover Effect */}
      <div
        className={`relative overflow-hidden cursor-pointer bg-[#FFFFFF] ${
          featured ? 'aspect-[4/4] sm:aspect-[16/10]' : 'aspect-[4/4.5]'
        }`}
        onClick={() => navigate({ view: 'product', productId: garment.id })}
      >
        <GarmentVisual
          garment={garment}
          activeColor={activeColor}
          hovered={hovered}
          className="w-full h-full"
        />

        {garment.badge && (
          <div
            className={`absolute top-3 left-3 px-2.5 py-1.5 font-press text-[8px] uppercase tracking-[0.1em] rounded-sm flex items-center gap-1.5 border ${
              garment.badge === 'New Arrival'
                ? 'bg-[#E6B8C7] border-[#49332E]/25 text-[#49332E]'
                : 'bg-[#49332E] border-[#D8DFE8]/60 text-[#FAF6F2]'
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

        {/* Wishlist Heart Icon */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            void toggleWishlist(garment, activeColor.name, defaultSize);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer border ${
            wishlisted
              ? 'bg-[#E6B8C7] border-[#49332E] text-[#49332E]'
              : 'bg-[#FAF6F2] border-[#D8DFE8] text-[#49332E] hover:bg-[#E6B8C7] hover:border-[#49332E]'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <WishHeartIcon className="w-4 h-4" filled={wishlisted} />
        </button>

        {/* Subtle Hover Quick-Add Strip */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void addToBag(garment, defaultSize, activeColor.name, activeColor.hex, 1);
            }}
            className="flex-1 py-2.5 px-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-[#362420] transition-colors shadow-md cursor-pointer"
          >
            Quick Add · {defaultSize}
          </button>
        </div>
      </div>

      {/* Product Copy, Star Rating & Swatches */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-2.5 border-t border-[#D8DFE8]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#49332E]/75 truncate">
              {collectionMeta.title}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-[#49332E] shrink-0 tabular-nums">
              <Star className="w-3 h-3 fill-[#E6B8C7] text-[#49332E]" />
              <span>{rating.toFixed(1)}</span>
              <span className="text-[#49332E]/60">({reviewCount})</span>
            </div>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-2">
            <h3
              onClick={() => navigate({ view: 'product', productId: garment.id })}
              className="font-medium text-[15px] text-[#49332E] leading-snug cursor-pointer group-hover:text-[#000000] transition-colors line-clamp-1"
            >
              {garment.name}
            </h3>
            <span className="font-semibold text-[15px] text-[#000000] tabular-nums shrink-0">
              {formatRupees(garment.price)}
            </span>
          </div>
        </div>

        {/* Colour Swatches & Details Link */}
        <div className="pt-2.5 border-t border-[#49332E]/15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Colour variations">
            {garment.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={color.name}
                aria-label={`Select colour ${color.name}`}
                className={`w-3.5 h-3.5 rounded-full border border-[#49332E]/35 transition-transform cursor-pointer ${
                  idx === selectedColorIdx
                    ? 'ring-2 ring-[#E6B8C7] ring-offset-2 ring-offset-[#FAF6F2] scale-110'
                    : 'opacity-85 hover:opacity-100'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate({ view: 'product', productId: garment.id })}
            className="text-[11px] uppercase tracking-[0.16em] text-[#49332E] hover:bg-[#E6B8C7]/45 px-2.5 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors"
          >
            View Piece →
          </button>
        </div>
      </div>
    </article>
  );
};
