import React from 'react';
import { OrderRecord } from '../types';
import { useStore } from '../context/StoreContext';
import { formatRupees } from '../data/catalog';
import { RibbonBowIcon, StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

interface ConfirmationPageProps {
  order: OrderRecord;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ order }) => {
  const { navigate } = useStore();

  return (
    <div className="min-h-[82vh] bg-[#49332E] text-[#FAF6F2] py-16 px-4">
      <div className="max-w-2xl mx-auto bg-[#FAF6F2] text-[#000000] rounded-3xl atelier-frame p-8 sm:p-12 space-y-8 shadow-2xl">
        <div className="text-center space-y-3">
          <RibbonBowIcon metallic className="w-9 h-9 mx-auto" />
          <p className="text-xs uppercase tracking-[0.24em] text-[#49332E] font-medium">
            Parcel Reserved · {order.orderNumber}
          </p>
          <h1 className="font-pixel text-3xl sm:text-5xl text-[#49332E]">
            Your Y2K Fashion Order Is Confirmed, {order.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm text-[#000000]/80 max-w-md mx-auto">
            Your CLISHQ pieces are being pressed, wrapped in crisp off-white tissue, and tied with baby pink ribbon.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#D8DFE8] p-5 space-y-3">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#49332E] font-medium">
            <h2>Ordered Pieces</h2>
            <StarSparkleIcon metallic className="w-3.5 h-3.5" />
          </div>
          <div className="divide-y divide-[#D8DFE8]">
            {order.items.map((item, idx) => (
              <div key={`${item.productId}-${idx}`} className="py-3 flex justify-between gap-4 text-sm">
                <div>
                  <p className="font-medium text-base text-[#49332E]">{item.name}</p>
                  <p className="text-xs text-[#000000]/80">
                    Size {item.size} · {item.colorName} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-base text-[#000000] tabular-nums">
                  {formatRupees(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#D8DFE8] flex justify-between font-semibold text-xl text-[#49332E]">
            <span>Total</span>
            <span className="tabular-nums">{formatRupees(order.total)}</span>
          </div>
        </div>

        <div className="text-xs text-[#000000]/80 flex flex-col sm:flex-row justify-between gap-4 border-t border-[#D8DFE8] pt-5">
          <div>
            <span className="uppercase tracking-[0.16em] text-[#49332E] font-medium block mb-1">
              Dispatch Address
            </span>
            <p>
              {order.address}, {order.city} {order.postalCode}
            </p>
          </div>
          <div className="sm:text-right">
            <span className="uppercase tracking-[0.16em] text-[#49332E] font-medium block mb-1">
              Confirmation Copy
            </span>
            <p>{order.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="px-7 py-3 rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring hover:bg-[#362420] transition-colors text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
          >
            Return Home
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'lookbook' })}
            className="px-7 py-3 rounded-full bg-[#E6B8C7] text-[#49332E] border border-[#D8DFE8] hover:bg-[#FFFFFF] transition-colors text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
          >
            Read Lookbook
          </button>
        </div>
      </div>
    </div>
  );
};
