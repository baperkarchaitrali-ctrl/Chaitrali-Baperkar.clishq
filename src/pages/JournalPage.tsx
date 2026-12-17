import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, getJournalArticleById } from '../data/journal';
import { getGarmentById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { RibbonBowIcon, StarSparkleIcon } from '../components/icons/WhimsicalMotifs';

interface JournalPageProps {
  initialArticleId?: string;
}

export const JournalPage: React.FC<JournalPageProps> = ({ initialArticleId }) => {
  const { navigate } = useStore();

  const activeArticle =
    (initialArticleId && getJournalArticleById(initialArticleId)) || JOURNAL_ARTICLES[0];
  const currentIndex = JOURNAL_ARTICLES.findIndex((a) => a.id === activeArticle.id);
  const prevArticle = JOURNAL_ARTICLES[(currentIndex - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
  const nextArticle = JOURNAL_ARTICLES[(currentIndex + 1) % JOURNAL_ARTICLES.length];

  const pairedGarments = activeArticle.featuredGarmentIds
    .map((id) => getGarmentById(id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const handleBackToJournalSection = () => {
    navigate({ view: 'home' });
    window.setTimeout(() => {
      document.getElementById('section-journal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 220);
  };

  return (
    <div className="bg-[#49332E] text-[#FAF6F2] min-h-screen">
      {/* Magazine Issue Top Masthead & Essay Switcher */}
      <section className="bg-[#362420] border-b border-[#D8DFE8]/25 py-8 sm:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackToJournalSection}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs uppercase tracking-[0.18em] hover:bg-[#FAF6F2] hover:text-[#49332E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to The Clishq Journal</span>
            </button>

            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E6B8C7]">
              <RibbonBowIcon metallic className="w-4 h-4 shrink-0" />
              <span>THE CLISHQ JOURNAL</span>
            </div>
          </div>

          {/* Interactive Essay Switcher */}
          <nav aria-label="Journal essay switcher" className="flex items-center gap-2 overflow-x-auto pb-1">
            {JOURNAL_ARTICLES.map((item, idx) => {
              const isSelected = item.id === activeArticle.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isSelected ? 'page' : undefined}
                  onClick={() => navigate({ view: 'journal', articleId: item.id })}
                  className={`px-4 py-2 min-h-[40px] rounded-full text-xs tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#E6B8C7] text-[#49332E] font-semibold border border-[#FAF6F2]'
                      : 'bg-[#49332E] text-[#FAF6F2]/85 border border-[#D8DFE8]/30 hover:border-[#E6B8C7]'
                  }`}
                >
                  0{idx + 1}. {item.title.split(':')[0]}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Complete Article Reader Spread */}
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="rounded-3xl bg-[#FAF6F2] text-[#000000] atelier-frame overflow-hidden shadow-2xl">
          {/* Article Title Header */}
          <header className="px-5 sm:px-12 pt-7 sm:pt-12 pb-6 sm:pb-8 space-y-4 border-b border-[#D8DFE8]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#49332E]/85 font-medium">
              <span>{activeArticle.issueLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {activeArticle.author}</span>
            </div>

            <h1 className="font-pixel text-3xl sm:text-5xl text-[#49332E] leading-[1.08]">
              <span className="block font-sans text-[11px] uppercase tracking-[0.22em] text-[#49332E]/85 mb-2">
                Y2K Fashion Journal
              </span>
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-xl text-[#49332E]/90 leading-relaxed max-w-3xl">
              {activeArticle.subtitle}
            </p>
          </header>

          {/* Editorial Cover Photography */}
          <figure className="px-5 sm:px-12 pt-6 sm:pt-8">
            <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D8DFE8] aspect-[4/3] sm:aspect-[16/10] shadow-md">
              <OptimizedPicture
                src={activeArticle.coverImage}
                manifestKey={activeArticle.coverKey}
                alt={activeArticle.coverAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#49332E]/85 tracking-wide flex items-center gap-2">
              <StarSparkleIcon metallic className="w-3 h-3 shrink-0" />
              <span>{activeArticle.coverCaption}</span>
            </figcaption>
          </figure>

          {/* Article Prose Body */}
          <div className="px-5 sm:px-12 py-8 sm:py-12 max-w-3xl mx-auto space-y-10">
            {/* Introduction */}
            <div className="space-y-5">
              {activeArticle.introParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-base sm:text-[17px] leading-[1.8] text-[#000000]/85 ${
                    index === 0
                      ? 'first-letter:float-left first-letter:font-pixel first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-[#49332E] first-letter:mr-3 first-letter:mt-1'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Multi-Heading Sections */}
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="space-y-5 pt-4 border-t border-[#D8DFE8]">
                <h2 className="font-pixel text-2xl sm:text-3xl text-[#49332E] leading-[1.16]">
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base sm:text-[17px] leading-[1.8] text-[#000000]/85"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {section.pullQuote && (
                  <blockquote className="my-6 p-6 rounded-2xl bg-[#E6B8C7]/45 border border-[#D8DFE8] font-pixel text-xl sm:text-2xl text-[#49332E] leading-snug">
                    {section.pullQuote}
                  </blockquote>
                )}
              </section>
            ))}

            {/* Closing Editorial Dispatch */}
            <div className="p-6 rounded-2xl bg-[#362420] text-[#FAF6F2] chrome-ring space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E6B8C7]">
                <StarSparkleIcon metallic className="w-3.5 h-3.5" />
                <span>Editor’s Styling Note</span>
              </div>
              <p className="text-sm sm:text-base text-[#FAF6F2]/90 leading-relaxed">
                {activeArticle.closingNote}
              </p>
            </div>
          </div>

          {/* Prev / Next Essay Navigation */}
          <div className="px-5 sm:px-12 py-6 bg-[#E6B8C7]/35 border-t border-[#D8DFE8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate({ view: 'journal', articleId: prevArticle.id })}
              className="inline-flex items-center gap-2.5 text-left px-4 py-2.5 rounded-2xl bg-[#FAF6F2] border border-[#D8DFE8] hover:border-[#49332E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#49332E] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#49332E]/85">
                  Previous Essay
                </span>
                <span className="block text-xs font-semibold text-[#49332E] truncate max-w-full sm:max-w-[230px]">
                  {prevArticle.title}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'journal', articleId: nextArticle.id })}
              className="inline-flex items-center justify-end gap-2.5 text-right px-4 py-2.5 rounded-2xl bg-[#FAF6F2] border border-[#D8DFE8] hover:border-[#49332E] transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#49332E]/85">
                  Next Essay
                </span>
                <span className="block text-xs font-semibold text-[#49332E] truncate max-w-full sm:max-w-[230px]">
                  {nextArticle.title}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#49332E] shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Paired Clishq Pieces From This Essay */}
        {pairedGarments.length > 0 && (
          <section className="mt-14 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7]">
                  Styled in This Story
                </p>
                <h2 className="mt-1 font-pixel text-2xl sm:text-4xl text-[#FAF6F2]">
                  Shop Pieces Mentioned
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-chrome-silver text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer self-start sm:self-auto"
              >
                <span>Browse All Pieces</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pairedGarments.map((item) => (
                <ProductCard key={item.id} garment={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
