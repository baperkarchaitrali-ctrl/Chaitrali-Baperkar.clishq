import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatRupees, getGarmentById } from '../data/catalog';
import { WishHeartIcon } from './icons/WhimsicalMotifs';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    moveWishlistToBag,
    navigate,
  } = useStore();

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-xs"
            onClick={() => setWishlistOpen(false)}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[92vw] max-w-md bg-[#FAF6F2] text-[#000000] h-full flex flex-col border-r-2 border-[#D8DFE8] shadow-2xl"
            aria-label="Saved Wishlist"
          >
            <div className="px-5 sm:px-6 py-5 border-b border-[#49332E]/15 flex items-center justify-between bg-[#49332E] text-[#FAF6F2]">
              <div className="flex items-center gap-2.5">
                <WishHeartIcon className="w-5 h-5 text-[#E6B8C7]" filled />
                <h2 className="font-pixel text-xl sm:text-2xl text-[#FAF6F2]">Saved Wardrobe</h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="p-2 text-[#FAF6F2] hover:bg-[#E6B8C7]/25 rounded-full cursor-pointer transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
              {wishlist.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <WishHeartIcon className="w-8 h-8 text-[#E6B8C7] stroke-[#49332E] mx-auto" filled />
                  <p className="font-pixel text-xl text-[#49332E]">Nothing saved yet</p>
                  <p className="text-sm text-[#49332E]/75 max-w-xs mx-auto">
                    Tap the heart on any halter, skirt, handbag, or hair clip to collect favourites here.
                  </p>
                </div>
              ) : (
                wishlist.map((entry) => {
                  const garment = getGarmentById(entry.productId);
                  if (!garment) return null;
                  return (
                    <div
                      key={entry.productId}
                      className="flex gap-4 p-3.5 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8]"
                    >
                      <div
                        onClick={() => {
                          setWishlistOpen(false);
                          navigate({ view: 'product', productId: garment.id });
                        }}
                        className={`w-20 h-24 rounded-lg shrink-0 overflow-hidden cursor-pointer border border-[#D8DFE8] ${
                          garment.studioPlate ? 'bg-[#FFFFFF] p-1' : ''
                        }`}
                      >
                        <img
                          src={garment.primaryImage}
                          alt={garment.name}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full ${
                            garment.studioPlate ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              onClick={() => {
                                setWishlistOpen(false);
                                navigate({ view: 'product', productId: garment.id });
                              }}
                              className="font-medium text-base text-[#49332E] leading-tight cursor-pointer hover:text-[#000000]"
                            >
                              {garment.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => void toggleWishlist(garment)}
                              className="text-[#49332E]/60 hover:text-[#000000] cursor-pointer p-1"
                              aria-label={`Remove ${garment.name} from wishlist`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#49332E]/75">
                            {entry.colorName} · Size {entry.size}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="font-semibold text-base text-[#49332E] tabular-nums">
                            {formatRupees(garment.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => void moveWishlistToBag(garment.id)}
                            className="px-4 py-1.5 rounded-full bg-[#49332E] text-[#FAF6F2] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer"
                          >
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
