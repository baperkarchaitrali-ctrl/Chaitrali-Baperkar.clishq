import React, { useEffect, useMemo, useState } from 'react';
import { LogOut, Search, User as UserIcon, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GARMENTS, formatRupees } from '../data/catalog';
import {
  applySeoMetadata,
  getSeoDescriptionForHomeSection,
  getSeoTitleForHomeSection,
} from '../data/seoTitles';
import { OptimizedPicture } from './OptimizedPicture';
import { AtelierBagIcon, StarSparkleIcon, WishHeartIcon } from './icons/WhimsicalMotifs';

type SectionNavItem = {
  id:
    | 'section-home'
    | 'section-new-arrivals'
    | 'section-collections'
    | 'section-lookbook'
    | 'section-journal'
    | 'section-about';
  label: string;
};

const TOP_NAV_ITEMS: SectionNavItem[] = [
  { id: 'section-home', label: 'Home' },
  { id: 'section-new-arrivals', label: 'New Arrivals' },
  { id: 'section-collections', label: 'Collections' },
  { id: 'section-lookbook', label: 'Lookbook' },
  { id: 'section-journal', label: 'Journal' },
  { id: 'section-about', label: 'About Us' },
];

export const Header: React.FC = () => {
  const {
    route,
    navigate,
    user,
    signInWithGoogle,
    signOutUser,
    bagCount,
    wishlist,
    setBagOpen,
    setWishlistOpen,
    bagPulseKey,
    lastAddedLabel,
  } = useStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState<SectionNavItem['id']>('section-home');

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    if (route.view !== 'home') return;

    const observers: IntersectionObserver[] = [];
    for (const item of TOP_NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(item.id);
            }
          }
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 },
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [route.view]);

  useEffect(() => {
    if (route.view !== 'home') return;
    applySeoMetadata(
      getSeoTitleForHomeSection(activeSection),
      getSeoDescriptionForHomeSection(activeSection),
    );
  }, [route.view, activeSection]);

  const handleSectionNav = (id: SectionNavItem['id']) => {
    setActiveSection(id);
    if (route.view !== 'home') {
      navigate({ view: 'home' });
      window.setTimeout(() => {
        if (id === 'section-home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 240);
      return;
    }
    if (id === 'section-home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GARMENTS.slice(0, 6);
    return GARMENTS.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.collection.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.colors.some((c) => c.name.toLowerCase().includes(q)),
    ).slice(0, 8);
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-40 bg-[#49332E]/95 backdrop-blur-md">
      {/* Main Compact Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-4">
        {/* TOP-LEFT: Shopping Bag & Wishlist Heart Icons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            key={bagPulseKey}
            type="button"
            onClick={() => setBagOpen(true)}
            className="relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#362420] text-[#FAF6F2] chrome-ring hover:bg-[#FAF6F2] hover:text-[#49332E] transition-colors cursor-pointer shrink-0 min-h-[36px]"
            aria-label={`Open shopping bag (${bagCount} items)`}
          >
            <AtelierBagIcon className="w-4 h-4 text-[#E6B8C7]" />
            <span className="text-xs font-medium tabular-nums">{bagCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="relative inline-flex items-center justify-center p-2 rounded-full text-[#FAF6F2] hover:bg-[#E6B8C7]/20 transition-colors cursor-pointer min-w-[36px] min-h-[36px]"
            aria-label={`Open wishlist (${wishlist.length} items)`}
          >
            <WishHeartIcon
              className={`w-[18px] h-[18px] ${
                wishlist.length > 0 ? 'text-[#E6B8C7]' : 'text-[#D8DFE8]'
              }`}
              filled={wishlist.length > 0}
            />
          {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#E6B8C7] border border-[#49332E] text-[#49332E] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>
        </div>

        {/* TOP-CENTER: Always-Visible Navigation Bar (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center justify-center gap-5 lg:gap-7"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isActive =
              (route.view === 'home' && activeSection === item.id) ||
              (route.view === 'journal' && item.id === 'section-journal') ||
              (route.view === 'lookbook' && item.id === 'section-lookbook') ||
              (route.view === 'collections' && item.id === 'section-collections') ||
              (route.view === 'about' && item.id === 'section-about');
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSectionNav(item.id)}
                className={`relative py-1 text-[11px] lg:text-xs uppercase tracking-[0.17em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#E6B8C7] font-semibold'
                    : 'text-[#FAF6F2]/85 hover:text-[#FFFFFF]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E6B8C7]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* TOP-RIGHT: Functional Search Icon (+ discreet Account access) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={signOutUser}
              title={`Signed in as ${user.displayName || 'Guest'} — Sign out`}
              aria-label="Sign out"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs text-[#FAF6F2]/85 hover:text-[#E6B8C7] transition-colors cursor-pointer"
            >
              <span className="max-w-[78px] truncate">{user.displayName?.split(' ')[0]}</span>
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              title="Sign in with Google"
              aria-label="Sign in"
              className="hidden sm:inline-flex p-2 rounded-full text-[#D8DFE8] hover:text-[#E6B8C7] transition-colors cursor-pointer"
            >
              <UserIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full transition-colors cursor-pointer min-w-[36px] min-h-[36px] ${
              searchOpen
                ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                : 'chrome-ring text-[#FAF6F2] hover:bg-[#FAF6F2] hover:text-[#49332E]'
            }`}
            aria-label={searchOpen ? 'Close search' : 'Search garments'}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
          >
            {searchOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Search className="w-4 h-4" aria-hidden="true" />}
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em]">
              Search
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Always-Visible Compact Horizontal Navigation Strip */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden border-t border-[#FAF6F2]/10 bg-[#3D2A25]/95 px-3 py-1 flex items-center justify-between gap-2 overflow-x-auto"
      >
        {TOP_NAV_ITEMS.map((item) => {
          const isActive =
            (route.view === 'home' && activeSection === item.id) ||
            (route.view === 'journal' && item.id === 'section-journal') ||
            (route.view === 'lookbook' && item.id === 'section-lookbook') ||
            (route.view === 'collections' && item.id === 'section-collections') ||
            (route.view === 'about' && item.id === 'section-about');
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleSectionNav(item.id)}
              className={`text-[9px] uppercase tracking-[0.06em] whitespace-nowrap shrink-0 min-h-[34px] flex items-center px-0.5 cursor-pointer transition-colors ${
                isActive
                  ? 'text-[#E6B8C7] font-semibold underline underline-offset-4'
                  : 'text-[#FAF6F2]/85 hover:text-[#FFFFFF]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Reflective Metallic Chrome Hairline */}
      <div className="chrome-hairline w-full" aria-hidden="true" />

      {/* Expandable Functional Search Panel */}
      {searchOpen && (
        <div
          id="header-search-panel"
          role="region"
          aria-label="Garment search"
          className="bg-[#FAF6F2] text-[#000000] border-b border-[#D8DFE8] px-4 sm:px-6 lg:px-8 py-5 shadow-2xl"
        >
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="relative flex items-center">
              <label htmlFor="header-search-input" className="sr-only">
                Search garments by name, category, collection, or colour
              </label>
              <Search className="w-4 h-4 text-[#49332E] absolute left-4 pointer-events-none" aria-hidden="true" />
              <input
                id="header-search-input"
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search halters, denim minis, fairy maxis, handbags, or clips..."
                className="w-full pl-11 pr-24 py-3 rounded-full bg-[#FFFFFF] border border-[#49332E]/40 text-sm text-[#000000] placeholder:text-[#000000]/65 focus:border-[#49332E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-medium text-[#49332E] hover:text-[#000000] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {searchResults.length === 0 ? (
              <p className="text-sm text-[#000000]/80 text-center py-4">
                No pieces matched “{searchQuery}”. Try “halter”, “denim”, “maxi”, “bag”, or “clips”.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-72 overflow-y-auto pr-1">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate({ view: 'product', productId: item.id });
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#49332E]/20 hover:border-[#49332E] hover:bg-[#E6B8C7]/30 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-14 rounded-lg bg-[#FFFFFF] border border-[#D8DFE8] p-1 shrink-0 overflow-hidden">
                      <OptimizedPicture
                        src={item.primaryImage}
                        alt={item.imageAlt}
                        sizes="48px"
                        className="block w-full h-full"
                        imgClassName="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#49332E] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#000000] tabular-nums">
                        {formatRupees(item.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#49332E]/15 text-xs">
              <span className="text-[#49332E]">
                {searchQuery ? `${searchResults.length} matching pieces` : 'Featured Suggestions'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  navigate({ view: 'shop', category: 'all', collection: 'all' });
                }}
                className="text-[#49332E] hover:bg-[#E6B8C7]/45 px-2.5 py-1 rounded-full uppercase tracking-[0.16em] font-medium cursor-pointer transition-colors"
              >
                Browse Full Shop →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Add-to-Bag Notification Bar */}
      {lastAddedLabel && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#362420] text-[#FAF6F2] border-b border-[#D8DFE8]/40 px-4 py-2 text-center text-xs tracking-wide flex items-center justify-center gap-2"
        >
          <StarSparkleIcon metallic className="w-3 h-3" />
          <span>Added to your bag: {lastAddedLabel}</span>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="underline underline-offset-2 text-[#E6B8C7] font-medium ml-2 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </header>
  );
};
