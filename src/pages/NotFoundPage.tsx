import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RibbonBowIcon, StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

interface NotFoundPageProps {
  requestedPath?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ requestedPath }) => {
  const { navigate } = useStore();

  const quickLinks = [
    {
      label: 'Shop',
      href: '/y2k-fashion',
      route: { view: 'shop' as const, category: 'all' as const, collection: 'all' as const },
      note: 'Browse all 27 archival pieces',
    },
    {
      label: 'New Arrivals',
      href: '/new-arrivals',
      route: {
        view: 'shop' as const,
        category: 'all' as const,
        collection: 'all' as const,
        labelFilter: 'New Arrival' as const,
      },
      note: 'Fresh seasonal drops',
    },
    {
      label: 'Collections',
      href: '/y2k-collections',
      route: { view: 'collections' as const },
      note: 'Four curated fashion edits',
    },
    {
      label: 'Journal',
      href: '/y2k-fashion-journal',
      route: { view: 'journal' as const },
      note: 'Essays & 2000s style notes',
    },
  ];

  return (
    <section className="min-h-[76vh] bg-[#49332E] text-[#FAF6F2] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="max-w-2xl w-full rounded-3xl bg-[#FAF6F2] text-[#000000] atelier-frame p-7 sm:p-12 text-center shadow-2xl space-y-6">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-[#49332E] font-semibold">
          <RibbonBowIcon metallic className="w-5 h-5" />
          <span>404 · Off the Rack</span>
        </div>

        <h1 className="font-pixel text-3xl sm:text-5xl text-[#49332E] leading-[1.1]">
          Oops! Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-[#000000]/85 max-w-lg mx-auto leading-relaxed">
          That hanger looks empty—the page you were searching for has moved or doesn&apos;t exist in the Clishq atelier archive. Let&apos;s bring you back to our favourite pieces.
        </p>

        {requestedPath && requestedPath !== '/404' && (
          <p className="inline-block px-3.5 py-1.5 rounded-full bg-[#E6B8C7]/45 border border-[#49332E]/20 text-xs text-[#49332E] break-all max-w-full">
            Unavailable URL: <span className="font-medium">{requestedPath}</span>
          </p>
        )}

        <div className="pt-1">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate({ view: 'home' });
              }
            }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[44px] rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#362420] transition-colors"
          >
            <StarSparkleIcon metallic className="w-3.5 h-3.5" />
            <span>Back to Homepage</span>
          </a>
        </div>

        <div className="pt-5 border-t border-[#D8DFE8] space-y-4">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#49332E] font-semibold">
            Continue Exploring Clishq
          </h2>
          <nav
            aria-label="404 recovery links"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left"
          >
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate(item.route);
                  }
                }}
                className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#D8DFE8] hover:border-[#49332E] hover:bg-[#E6B8C7]/35 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-[#49332E]">
                    {item.label}
                  </span>
                  <span className="block text-xs text-[#000000]/75 truncate">
                    {item.note}
                  </span>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#49332E] shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
