import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { getPathForRoute } from '../data/routes';
import { useStore } from '../context/StoreContext';
import { OptimizedPicture } from './OptimizedPicture';
import { StarSparkleIcon } from './icons/WhimsicalMotifs';

export const JournalSection: React.FC = () => {
  const { navigate } = useStore();

  return (
    <section
      id="section-journal"
      className="scroll-mt-24 sm:scroll-mt-20 bg-[#E6B8C7] text-[#49332E] py-16 sm:py-22 border-t border-[#D8DFE8]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Magazine Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#49332E] flex items-center gap-2 font-semibold">
              <StarSparkleIcon metallic className="w-3.5 h-3.5 shrink-0" />
              <span>Fashion Essays · Culture · Styling Notes</span>
            </p>
            <h2 className="mt-2 font-pixel text-3xl sm:text-5xl text-[#49332E] tracking-tight">
              THE CLISHQ JOURNAL
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#49332E] leading-relaxed">
              Stories, nostalgia dispatches, and modern styling essays celebrating the Y2K spirit, dress-up confidence, and expressive silhouettes.
            </p>
          </div>

          <a
            href="/y2k-fashion-journal"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate({ view: 'journal' });
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#362420] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-[#E6B8C7]" aria-hidden="true" />
            <span>Open Full Journal</span>
          </a>
        </div>

        <div className="chrome-hairline w-full mb-10" aria-hidden="true" />

        {/* 3 Editorial Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {JOURNAL_ARTICLES.map((article) => {
            const articlePath = getPathForRoute({ view: 'journal', articleId: article.id });
            return (
              <article
                key={article.id}
                className="group rounded-3xl bg-[#FAF6F2] text-[#000000] atelier-frame flex flex-col justify-between overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Editorial Magazine Cover Image */}
                  <a
                    href={articlePath}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate({ view: 'journal', articleId: article.id });
                      }
                    }}
                    className="block m-3 mb-0 aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D8DFE8] cursor-pointer relative"
                  >
                    <span className="sr-only">Read article {article.title}: </span>
                    <OptimizedPicture
                      src={article.coverImage}
                      manifestKey={article.coverKey}
                      alt={article.coverAlt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </a>

                  {/* Metadata + Title + Excerpt */}
                  <div className="p-6 pb-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#49332E]/85 font-medium">
                      <span className="whitespace-nowrap">{article.issueLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums whitespace-nowrap">{article.readTime}</span>
                    </div>

                    <h3 className="font-pixel text-xl sm:text-2xl leading-[1.18] text-[#49332E]">
                      <a
                        href={articlePath}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            e.preventDefault();
                            navigate({ view: 'journal', articleId: article.id });
                          }
                        }}
                        className="group-hover:text-[#362420] hover:underline transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="text-sm text-[#000000]/85 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 pb-6 pt-3">
                  <div className="border-t border-[#D8DFE8] pt-4 flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#49332E]/85 font-medium">
                      {article.publishedDate}
                    </span>

                    <a
                      href={articlePath}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          navigate({ view: 'journal', articleId: article.id });
                        }
                      }}
                      aria-label={`Read more about ${article.title}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] rounded-full bg-[#49332E] text-[#FAF6F2] chrome-ring text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#362420] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E6B8C7] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
