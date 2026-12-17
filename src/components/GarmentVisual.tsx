import React from 'react';
import { Garment, GarmentColor } from '../types';
import { OptimizedPicture } from './OptimizedPicture';
import { BlossomMotifIcon, StarSparkleIcon } from './icons/WhimsicalMotifs';

interface GarmentVisualProps {
  garment: Garment;
  activeColor?: GarmentColor;
  viewMode?: 'editorial' | 'alternate' | 'sketch' | 'fabric';
  hovered?: boolean;
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Renders editorial photography OR studio-cutout garment plates (using soft mauve-rose
 * backdrop + mix-blend-multiply so white cutouts integrate seamlessly), plus custom
 * fashion-plate silhouettes and fabric swatch cards.
 */
export const GarmentVisual: React.FC<GarmentVisualProps> = ({
  garment,
  activeColor,
  viewMode = 'editorial',
  hovered = false,
  decorative = false,
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px',
  className = 'w-full h-full',
}) => {
  const color = activeColor || garment.colors[0];

  if (viewMode === 'editorial' || viewMode === 'alternate') {
    const showHover = viewMode === 'alternate' || hovered;
    const primaryAlt = decorative ? '' : garment.imageAlt;
    const alternateAlt = decorative ? '' : garment.hoverImageAlt;

    if (garment.studioPlate) {
      return (
        <div className={`relative overflow-hidden bg-[#FFFFFF] ${className}`}>
          <OptimizedPicture
            src={garment.primaryImage}
            alt={primaryAlt}
            ariaHidden={decorative || showHover ? true : undefined}
            priority={priority && !showHover}
            sizes={sizes}
            imgClassName={`absolute inset-0 w-full h-full object-contain p-3.5 transition-all duration-500 ease-out ${
              showHover ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
          />
          <OptimizedPicture
            src={garment.hoverImage}
            alt={alternateAlt}
            ariaHidden={decorative || !showHover ? true : undefined}
            priority={priority && showHover}
            sizes={sizes}
            imgClassName={`absolute inset-0 w-full h-full object-contain p-3 transition-all duration-500 ease-out ${
              showHover ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden bg-[#FFFFFF] ${className}`}>
        <OptimizedPicture
          src={garment.primaryImage}
          alt={primaryAlt}
          ariaHidden={decorative || showHover ? true : undefined}
          priority={priority && !showHover}
          sizes={sizes}
          imgClassName={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            garment.imageFocus || 'object-center'
          } ${showHover ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
        />
        <OptimizedPicture
          src={garment.hoverImage}
          alt={alternateAlt}
          ariaHidden={decorative || !showHover ? true : undefined}
          priority={priority && showHover}
          sizes={sizes}
          imgClassName={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            showHover ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />
      </div>
    );
  }

  if (viewMode === 'fabric') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col justify-between p-8 bg-[#49332E] text-[#FFFFFF] ${className}`}
      >
        <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#E6B8C7]">
          <span>Atelier Swatch Plate</span>
          <StarSparkleIcon className="w-3.5 h-3.5 text-[#E6B8C7]" />
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center text-center">
          <div
            className="w-44 h-44 rounded-full border-2 border-[#E6B8C7] shadow-xl flex items-center justify-center relative"
            style={{ backgroundColor: color.hex }}
          >
            <div
              className="w-28 h-28 rounded-full border border-dashed flex items-center justify-center bg-[#FFFFFF]/10"
              style={{ borderColor: color.trimHex }}
            >
              <BlossomMotifIcon className="w-10 h-10 text-[#FFFFFF]" />
            </div>
          </div>
          <p className="mt-6 font-pixel text-2xl sm:text-3xl text-[#FFFFFF]">{color.name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#E6B8C7]">
            {color.finish} · Contrast Trim {color.trimHex}
          </p>
        </div>

        <div className="relative z-10 border-t border-[#E6B8C7]/35 pt-4 text-xs text-[#FFFFFF]/85 leading-relaxed">
          {garment.fabricNotes}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between p-8 bg-[#FFFFFF] text-[#000000] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-4 border border-[#49332E]/25"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#49332E]">
        <span>Atelier Pattern Study</span>
        <span>{garment.category.replace('-', ' & ')}</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center">
        <svg
          viewBox="0 0 220 260"
          className="w-56 h-64"
          role={decorative ? undefined : 'img'}
          aria-hidden={decorative ? true : undefined}
          aria-label={decorative ? undefined : `${garment.name} technical silhouette pattern illustration`}
        >
          <line x1="110" y1="12" x2="110" y2="248" stroke="#49332E" strokeOpacity="0.22" strokeDasharray="3 3" />
          <line x1="28" y1="108" x2="192" y2="108" stroke="#49332E" strokeOpacity="0.18" strokeDasharray="3 3" />
          {renderSilhouettePath(garment.silhouette, color.hex, color.trimHex)}
        </svg>
        <div className="mt-3 text-center">
          <p className="font-medium text-base tracking-wide text-[#49332E]">
            Fig. — {garment.name}
          </p>
          <p className="text-xs text-[#000000]/75 mt-0.5">
            Rendered in {color.name}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#49332E] border-t border-[#49332E]/20 pt-3">
        <span>CLISHQ Archive Plate</span>
        <span>{garment.sizes.join(' · ')}</span>
      </div>
    </div>
  );
};

function renderSilhouettePath(
  silhouette: Garment['silhouette'],
  fill: string,
  trim: string,
) {
  switch (silhouette) {
    case 'corset-gown':
      return (
        <g>
          <path d="M84 42 C96 54 124 54 136 42 L130 105 L90 105 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M90 105 C72 148 56 196 46 238 Q110 248 174 238 C164 196 148 148 130 105 Z" fill={trim} fillOpacity="0.88" stroke="#49332E" strokeWidth="1.5" />
          <path d="M90 105 L130 105" stroke={trim} strokeWidth="3" />
          <path d="M84 42 L82 28 M136 42 L138 28" stroke="#49332E" strokeWidth="1.5" />
        </g>
      );
    case 'velvet-blazer':
    case 'velvet-coat':
      return (
        <g>
          <path d="M72 44 L148 44 L168 118 L150 124 L138 78 L142 198 L78 198 L82 78 L70 124 L52 118 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M96 44 L110 92 L124 44" fill="none" stroke={trim} strokeWidth="2.5" />
          <circle cx="110" cy="112" r="3" fill={trim} />
          <circle cx="110" cy="134" r="3" fill={trim} />
        </g>
      );
    case 'pleated-midi':
    case 'tiered-skirt':
      return (
        <g>
          <rect x="82" y="54" width="56" height="12" rx="2" fill={trim} stroke="#49332E" strokeWidth="1.5" />
          <path d="M82 66 L50 220 Q110 232 170 220 L138 66 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M96 66 L82 224 M110 66 L110 226 M124 66 L138 224" stroke={trim} strokeOpacity="0.65" strokeWidth="1.2" />
        </g>
      );
    case 'y2k-mini':
      return (
        <g>
          <rect x="74" y="80" width="72" height="14" rx="2" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M74 94 L58 172 Q110 182 162 172 L146 94 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M92 94 L86 174 M110 94 L110 176 M128 94 L134 174" stroke={trim} strokeWidth="1.5" />
          <rect x="132" y="83" width="12" height="8" rx="1.5" fill={trim} />
        </g>
      );
    case 'pearl-bag':
      return (
        <g>
          <path d="M76 112 C76 62 144 62 144 112" fill="none" stroke="#E6B8C7" strokeWidth="5" strokeDasharray="1 7" strokeLinecap="round" />
          <path d="M64 112 L156 112 C164 166 154 202 110 202 C66 202 56 166 64 112 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M82 112 C94 126 126 126 138 112" fill="none" stroke={trim} strokeWidth="2" />
        </g>
      );
    case 'knit-bolero':
    case 'petal-cardigan':
      return (
        <g>
          <path d="M76 62 L144 62 L176 132 L152 142 L134 94 L134 174 L86 174 L86 94 L68 142 L44 132 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M100 62 L110 96 L120 62" fill="none" stroke={trim} strokeWidth="2" />
          <circle cx="110" cy="112" r="2.8" fill={trim} />
          <circle cx="110" cy="134" r="2.8" fill={trim} />
          <circle cx="110" cy="156" r="2.8" fill={trim} />
        </g>
      );
    default:
      return (
        <g>
          <path d="M84 52 C98 64 122 64 136 52 L144 198 Q110 208 76 198 Z" fill={fill} stroke="#49332E" strokeWidth="1.5" />
          <path d="M84 52 L80 34 M136 52 L140 34" stroke={trim} strokeWidth="1.8" />
          <path d="M84 62 Q110 74 136 62" fill="none" stroke={trim} strokeWidth="2" />
        </g>
      );
  }
}
