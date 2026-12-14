import React, { useId } from 'react';

interface IconProps {
  className?: string;
  metallic?: boolean;
}

/** Four-point fairytale star sparkle */
export const StarSparkleIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  metallic = false,
}) => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      fill={metallic ? `url(#${gradId})` : 'currentColor'}
      className={className}
      aria-hidden="true"
    >
      {metallic && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#D8DFE8" />
            <stop offset="52%" stopColor="#7E8693" />
            <stop offset="76%" stopColor="#F5F7FA" />
            <stop offset="100%" stopColor="#A6AEBA" />
          </linearGradient>
        </defs>
      )}
      <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
    </svg>
  );
};

/** Delicate tied satin ribbon bow */
export const RibbonBowIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  metallic = false,
}) => {
  const gradId = useId();
  const strokeVal = metallic ? `url(#${gradId})` : 'currentColor';
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke={strokeVal}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {metallic && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#C8D0DA" />
            <stop offset="65%" stopColor="#7C8490" />
            <stop offset="100%" stopColor="#F2F5F9" />
          </linearGradient>
        </defs>
      )}
      <path d="M14 11.5C11 6.5 4 5.5 3.5 9.8C3.1 13.4 9.5 14 14 11.5Z" />
      <path d="M14 11.5C17 6.5 24 5.5 24.5 9.8C24.9 13.4 18.5 14 14 11.5Z" />
      <circle cx="14" cy="11.5" r="1.8" fill={strokeVal} stroke="none" />
      <path d="M13 13C11.5 16.2 9.2 19 7.5 21" />
      <path d="M15 13C16.5 16.2 18.8 19 20.5 21" />
    </svg>
  );
};

/** Botanical garden blossom */
export const BlossomMotifIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  metallic = false,
}) => {
  const gradId = useId();
  const strokeVal = metallic ? `url(#${gradId})` : 'currentColor';
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={strokeVal}
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      {metallic && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#C8D0DA" />
            <stop offset="70%" stopColor="#7C8490" />
            <stop offset="100%" stopColor="#F2F5F9" />
          </linearGradient>
        </defs>
      )}
      <path d="M12 4.5C13.8 4.5 15 6.4 14.3 8.5C16.4 7.8 18.5 9 18.5 10.8C18.5 12.4 16.8 13.4 15 13.1C16.2 14.8 15.8 17 14.2 18C12.8 18.8 11.4 17.8 12 15.8C12.6 17.8 11.2 18.8 9.8 18C8.2 17 7.8 14.8 9 13.1C7.2 13.4 5.5 12.4 5.5 10.8C5.5 9 7.6 7.8 9.7 8.5C9 6.4 10.2 4.5 12 4.5Z" />
      <circle cx="12" cy="11.5" r="1.4" fill={strokeVal} stroke="none" />
    </svg>
  );
};

/** Boutique garment tote bag */
export const AtelierBagIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6.5 8.5H17.5L19 20.5H5L6.5 8.5Z" />
    <path d="M9 8.5V6.5C9 4.84 10.34 3.5 12 3.5C13.66 3.5 15 4.84 15 6.5V8.5" />
    <path d="M12 12.2L12.5 13.7L14 14.2L12.5 14.7L12 16.2L11.5 14.7L10 14.2L11.5 13.7L12 12.2Z" fill="currentColor" stroke="none" />
  </svg>
);

/** Wishlist heart */
export const WishHeartIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className = 'w-5 h-5',
  filled = false,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 20.2C12 20.2 4 15.1 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.4C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 15.1 12 20.2 12 20.2Z" />
  </svg>
);
