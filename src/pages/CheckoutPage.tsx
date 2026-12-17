import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatRupees, getGarmentById } from '../data/catalog';
import { PaymentMethod } from '../types';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

export const CheckoutPage: React.FC = () => {
  const {
    bag,
    subtotal,
    shippingFee,
    totalAmount,
    user,
    navigate,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (bag.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#49332E] text-[#FAF6F2] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#FAF6F2] text-[#000000] atelier-frame rounded-3xl p-8 text-center space-y-4">
          <StarSparkleIcon metallic className="w-7 h-7 mx-auto" />
          <h1 className="font-pixel text-2xl sm:text-3xl text-[#49332E]">
            Your Y2K Fashion Bag Is Waiting
          </h1>
          <p className="text-sm text-[#000000]/80">
            Select a halter, mini skirt, fairy maxi, or vintage bag before visiting checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
            className="px-7 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring hover:bg-[#362420] transition-colors text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
          >
            Explore Wardrobe
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const order = await placeOrder({
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
        paymentMethod,
      });
      navigate({ view: 'confirmation', order });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF6F2] bg-[#362420] chrome-ring px-4 py-2 rounded-full hover:bg-[#FAF6F2] hover:text-[#49332E] mb-8 cursor-pointer font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Continue Shopping</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#FAF6F2] text-[#000000] rounded-3xl border border-[#D8DFE8] p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#49332E] font-medium">
                Atelier Dispatch
              </p>
              <h1 className="mt-1 font-pixel text-3xl sm:text-4xl text-[#49332E]">
                Y2K Fashion Shipping &amp; Keepsake Details
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-full-name"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-full-name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  minLength={6}
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  minLength={4}
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  City
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-postal-code"
                  className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium mb-1.5"
                >
                  Postal Code
                </label>
                <input
                  id="checkout-postal-code"
                  type="text"
                  required
                  minLength={3}
                  autoComplete="postal-code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#D8DFE8] text-sm text-[#000000] focus:border-[#49332E]"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <span
                id="checkout-payment-label"
                className="block text-xs uppercase tracking-[0.16em] text-[#49332E] font-medium"
              >
                Payment Method (Boutique Demo)
              </span>
              <div
                role="radiogroup"
                aria-labelledby="checkout-payment-label"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {[
                  { id: 'card' as const, label: 'Card Payment' },
                  { id: 'apple_pay' as const, label: 'Express Pay' },
                  { id: 'cod' as const, label: 'Pay on Arrival' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === opt.id}
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`py-3 px-4 rounded-xl border text-xs uppercase tracking-wider cursor-pointer transition-colors ${
                      paymentMethod === opt.id
                        ? 'bg-[#E6B8C7] border-[#49332E] text-[#49332E] font-semibold'
                        : 'bg-[#FFFFFF] border-[#D8DFE8] text-[#000000] hover:border-[#49332E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs text-[#49332E] bg-[#E6B8C7] border border-[#49332E] px-4 py-2.5 rounded-xl"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#362420] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Wrapping Your Parcels…' : `Complete Order · ${formatRupees(totalAmount)}`}
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-[#49332E]">
              <ShieldCheck className="w-4 h-4 text-[#E6B8C7]" aria-hidden="true" />
              <span>Wrapped in crisp tissue &amp; pink ribbon · No live card charge</span>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:col-span-5 bg-[#FAF6F2] text-[#000000] rounded-3xl border border-[#D8DFE8] p-6 sm:p-8 space-y-5 shadow-xl">
            <h2 className="font-pixel text-2xl sm:text-3xl text-[#49332E]">Garment Summary</h2>
            <div className="space-y-3 divide-y divide-[#D8DFE8]">
              {bag.map((item) => {
                const garment = getGarmentById(item.productId);
                if (!garment) return null;
                return (
                  <div key={item.id} className="pt-3 first:pt-0 flex gap-3.5 items-center">
                    <div
                      className={`w-16 h-20 rounded-lg shrink-0 overflow-hidden border border-[#D8DFE8] ${
                        garment.studioPlate ? 'bg-[#FFFFFF] p-1' : ''
                      }`}
                    >
                      <OptimizedPicture
                        src={garment.primaryImage}
                        alt={garment.imageAlt}
                        sizes="64px"
                        className="block w-full h-full"
                        imgClassName={`w-full h-full ${
                          garment.studioPlate ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-base text-[#49332E] truncate">{garment.name}</p>
                      <p className="text-xs text-[#000000]/80">
                        Size {item.size} · {item.colorName} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-semibold text-base text-[#000000] tabular-nums">
                      {formatRupees(garment.price * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#D8DFE8] space-y-2 text-sm">
              <div className="flex justify-between text-[#000000]/80">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatRupees(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#000000]/80">
                <span>Courier Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatRupees(shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#D8DFE8] flex justify-between font-semibold text-xl text-[#49332E]">
                <span>Total</span>
                <span className="tabular-nums">{formatRupees(totalAmount)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
