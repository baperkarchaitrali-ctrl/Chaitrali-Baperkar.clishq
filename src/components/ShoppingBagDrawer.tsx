import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatRupees, getGarmentById } from '../data/catalog';
import { getProductPath } from '../data/routes';
import { OptimizedPicture } from './OptimizedPicture';
import { AtelierBagIcon, StarSparkleIcon } from './icons/WhimsicalMotifs';

export const ShoppingBagDrawer: React.FC = () => {
  const {
    bag,
    bagOpen,
    setBagOpen,
    updateBagQuantity,
    removeFromBag,
    subtotal,
    shippingFee,
    totalAmount,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagOpen, setBagOpen]);

  const freeShipRemaining = Math.max(0, 1499 - subtotal);

  return (
    <AnimatePresence>
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-xs"
            onClick={() => setBagOpen(false)}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-drawer-title"
            className="relative z-10 w-[92vw] max-w-md bg-[#FAF6F2] text-[#000000] h-full flex flex-col border-r-2 border-[#D8DFE8] shadow-2xl"
          >
            <div className="px-5 sm:px-6 py-5 border-b border-[#49332E]/15 flex items-center justify-between bg-[#49332E] text-[#FAF6F2]">
              <div className="flex items-center gap-2.5">
                <AtelierBagIcon className="w-5 h-5 text-[#E6B8C7]" />
                <h2 id="bag-drawer-title" className="font-pixel text-xl sm:text-2xl text-[#FAF6F2]">
                  Your Atelier Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="p-2 text-[#FAF6F2] hover:bg-[#E6B8C7]/25 rounded-full cursor-pointer transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Close shopping bag"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Complimentary Shipping Progress */}
            {subtotal > 0 && (
              <div className="px-5 sm:px-6 py-3 bg-[#E6B8C7] border-b border-[#49332E]/15 text-xs text-[#49332E]">
                {freeShipRemaining === 0 ? (
                  <span className="flex items-center gap-1.5 font-medium">
                    <StarSparkleIcon metallic className="w-3.5 h-3.5" />
                    Complimentary tracked courier shipping unlocked
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#49332E] tabular-nums">{formatRupees(freeShipRemaining)}</strong> more for complimentary courier shipping
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
              {bag.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <StarSparkleIcon metallic className="w-8 h-8 mx-auto" />
                  <p className="font-pixel text-xl text-[#49332E]">Your garment bag is empty</p>
                  <p className="text-sm text-[#49332E]/85 max-w-xs mx-auto">
                    Explore halters, denim minis, fairy maxis, and handbags in the boutique.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBagOpen(false);
                      navigate({ view: 'shop', category: 'all', collection: 'all' });
                    }}
                    className="px-6 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                bag.map((item) => {
                  const garment = getGarmentById(item.productId);
                  if (!garment) return null;
                  const productHref = getProductPath(garment.id);
                  return (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3.5 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8]"
                    >
                      <a
                        href={productHref}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            e.preventDefault();
                            setBagOpen(false);
                            navigate({ view: 'product', productId: garment.id });
                          }
                        }}
                        className={`w-20 h-24 rounded-lg shrink-0 overflow-hidden cursor-pointer border border-[#D8DFE8] block ${
                          garment.studioPlate ? 'bg-[#FFFFFF] p-1' : ''
                        }`}
                      >
                        <span className="sr-only">View {garment.name}: </span>
                        <OptimizedPicture
                          src={garment.primaryImage}
                          alt={garment.imageAlt}
                          sizes="80px"
                          className="block w-full h-full"
                          imgClassName={`w-full h-full ${
                            garment.studioPlate ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </a>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-medium text-base text-[#49332E] leading-tight">
                              <a
                                href={productHref}
                                onClick={(e) => {
                                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                    e.preventDefault();
                                    setBagOpen(false);
                                    navigate({ view: 'product', productId: garment.id });
                                  }
                                }}
                                className="hover:text-[#000000] hover:underline"
                              >
                                {garment.name}
                              </a>
                            </h3>
                            <button
                              type="button"
                              onClick={() => void removeFromBag(item.id)}
                              className="text-[#49332E]/80 hover:text-[#000000] cursor-pointer p-1"
                              aria-label={`Remove ${garment.name}`}
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-[#49332E]/85">
                            <span
                              aria-hidden="true"
                              className="w-3 h-3 rounded-full border border-[#49332E]/40 shrink-0"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span>{item.colorName}</span>
                            <span aria-hidden="true">·</span>
                            <span>Size {item.size}</span>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#49332E]/30 bg-[#FAF6F2]">
                            <button
                              type="button"
                              onClick={() => void updateBagQuantity(item.id, item.quantity - 1)}
                              className="p-2 text-[#49332E] hover:bg-[#E6B8C7]/55 rounded-l-full cursor-pointer"
                              aria-label={`Decrease ${garment.name} quantity`}
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-2.5 text-xs text-[#000000] tabular-nums">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => void updateBagQuantity(item.id, item.quantity + 1)}
                              className="p-2 text-[#49332E] hover:bg-[#E6B8C7]/55 rounded-r-full cursor-pointer"
                              aria-label={`Increase ${garment.name} quantity`}
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="font-semibold text-base text-[#49332E] tabular-nums">
                            {formatRupees(garment.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {bag.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-[#49332E]/15 bg-[#FAF6F2] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#49332E]/80">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatRupees(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#49332E]/80">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : formatRupees(shippingFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#49332E]/15 flex justify-between font-semibold text-lg text-[#49332E]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums text-[#49332E]">{formatRupees(totalAmount)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBagOpen(false);
                    navigate({ view: 'checkout' });
                  }}
                  className="w-full py-3.5 rounded-full bg-[#49332E] text-[#FAF6F2] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#362420] chrome-ring transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
