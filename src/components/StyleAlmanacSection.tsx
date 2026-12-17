import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ClothingCategory } from '../types';
import { RibbonBowIcon, StarSparkleIcon } from './icons/WhimsicalMotifs';

interface StyleQuestionEntry {
  id: string;
  indexLabel: string;
  topicLabel: string;
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  shopCategory?: ClothingCategory | 'all';
  shopLinkText: string;
}

const STYLE_ALMANAC_ENTRIES: StyleQuestionEntry[] = [
  {
    id: 'qa-what-is-y2k-fashion',
    indexLabel: '01',
    topicLabel: 'Era & Origins',
    question: 'What Is Y2K Fashion?',
    shortAnswer:
      'Y2K fashion is a style inspired by the late 1990s and early 2000s, featuring playful silhouettes, bold accessories, denim and statement pieces.',
    detailedAnswer:
      "Y2K fashion brings back the iconic trends of the 2000s with a modern twist. Think mini skirts, fitted tops, denim, metallic accessories and playful styling. It's all about experimenting with outfits and expressing your individuality.",
    shopCategory: 'all',
    shopLinkText: 'Explore Y2K Archive',
  },
  {
    id: 'qa-how-to-style-y2k',
    indexLabel: '02',
    topicLabel: 'Silhouette Notes',
    question: 'How Do You Style a Y2K Outfit?',
    shortAnswer:
      'Combine statement tops, denim, mini skirts and eye-catching accessories to create an effortlessly nostalgic Y2K look.',
    detailedAnswer:
      'Start with a standout piece, such as a fitted baby tee, denim skirt or statement top. Add layered accessories, playful textures and shoes that complement your outfit. Mix modern pieces with 2000s-inspired fashion for a look that feels uniquely yours.',
    shopCategory: 'tops-corsets',
    shopLinkText: 'Shop Halters & Tops',
  },
  {
    id: 'qa-2000s-wardrobe-must-haves',
    indexLabel: '03',
    topicLabel: 'Wardrobe Staples',
    question: 'What Are the Must-Have Pieces in a 2000s Wardrobe?',
    shortAnswer:
      'Denim skirts, fitted tops, statement accessories, mini bags and playful silhouettes are iconic 2000s wardrobe staples.',
    detailedAnswer:
      'A 2000s-inspired wardrobe is built around versatile statement pieces. Explore denim clothing, fitted tops, mini skirts, star-inspired accessories and distinctive layers to recreate the era while adding your own personality.',
    shopCategory: 'mini-skirts',
    shopLinkText: 'Shop Denim & Mini Skirts',
  },
  {
    id: 'qa-what-is-whimsical-fashion',
    indexLabel: '04',
    topicLabel: 'Fantasy Dressing',
    question: 'What Is Whimsical Fashion?',
    shortAnswer:
      'Whimsical fashion combines playful details, imaginative styling and unexpected elements to create expressive outfits.',
    detailedAnswer:
      'Whimsical fashion is about having fun with personal style. Think unusual combinations, dreamy details, statement accessories and creative silhouettes. It brings a playful dimension to everyday dressing.',
    shopCategory: 'maxi-skirts',
    shopLinkText: 'Browse Fairy Maxi Skirts',
  },
  {
    id: 'qa-downtown-girl-aesthetic',
    indexLabel: '05',
    topicLabel: 'City Editorial',
    question: 'How Can You Create a Downtown Girl Aesthetic?',
    shortAnswer:
      'Mix relaxed denim, fitted tops, layered accessories and edgy statement pieces for effortless downtown girl vibes.',
    detailedAnswer:
      'The downtown girl aesthetic blends casual streetwear with an edgy fashion-editorial feel. Experiment with denim clothing, structured tops, layered jewellery and statement bags to create outfits that feel relaxed but intentional, with a subtle nod to rockstar gf vibes after dark.',
    shopCategory: 'handbags',
    shopLinkText: 'Shop Bags & Carryalls',
  },
  {
    id: 'qa-where-to-find-y2k',
    indexLabel: '06',
    topicLabel: 'Boutique Curation',
    question: 'Where Can You Find Y2K-Inspired Clothing and Accessories?',
    shortAnswer:
      'Clishq brings together Y2K-inspired clothing, statement accessories and expressive styles for your next outfit.',
    detailedAnswer:
      'Explore Clishq for a curated mix of 2000s fashion, denim clothing, whimsical pieces and star-inspired clothing and accessories. Discover styles that bring nostalgic trends into your modern wardrobe.',
    shopCategory: 'all',
    shopLinkText: 'Browse Full Collection',
  },
  {
    id: 'qa-why-2000s-trending',
    indexLabel: '07',
    topicLabel: 'Cultural Revival',
    question: 'Why Is 2000s Fashion Trending Again?',
    shortAnswer:
      '2000s fashion is trending again because of nostalgia, pop culture, social media and the revival of iconic vintage-inspired styles.',
    detailedAnswer:
      "The return of 2000s fashion is driven by nostalgia and a renewed love for expressive styling. Social media, celebrity-inspired outfits and fashion trends have brought back iconic pieces such as denim skirts, baby tees, mini bags and metallic accessories. Today's Y2K revival combines these nostalgic elements with modern styling, making the era feel fresh all over again.",
    shopCategory: 'all',
    shopLinkText: 'View New Arrivals',
  },
  {
    id: 'qa-accessories-complete-y2k',
    indexLabel: '08',
    topicLabel: 'Finishing Touches',
    question: 'What Accessories Complete a Y2K Look?',
    shortAnswer:
      'Statement belts, mini bags, chunky jewellery, star accessories, tinted sunglasses and metallic details complete a classic Y2K look.',
    detailedAnswer:
      'Accessories are an essential part of Y2K styling. Experiment with layered necklaces, chunky rings, playful hair accessories, mini shoulder bags, statement belts, tinted sunglasses and metallic details. Star-inspired clothing and accessories can add an extra playful touch to your outfit.',
    shopCategory: 'hair-clips',
    shopLinkText: 'Shop Silver Hair Clips',
  },
];

export const StyleAlmanacSection: React.FC = () => {
  const { navigate } = useStore();
  const [activeId, setActiveId] = useState<string>(STYLE_ALMANAC_ENTRIES[0].id);

  const handleJump = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="section-style-almanac"
      aria-labelledby="style-almanac-masthead"
      className="bg-[#49332E] text-[#FAF6F2] py-16 sm:py-24 border-t border-[#D8DFE8]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Masthead (Uses <p> so the 8 Q&As hold clean <h2> hierarchy) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E6B8C7] font-semibold">
              <RibbonBowIcon metallic className="w-4 h-4 shrink-0" />
              <span>The Clishq Style Almanac · Edition 04</span>
            </div>
            <p
              id="style-almanac-masthead"
              className="font-pixel text-3xl sm:text-5xl text-[#FAF6F2] leading-[1.08]"
            >
              Notes on 2000s Dressing
            </p>
          </div>
          <p className="text-sm text-[#FAF6F2]/80 max-w-md leading-relaxed">
            An editorial guide to Y2K fashion, whimsical silhouettes, denim styling, downtown girl vibes, and moody rockstar gf vibes.
          </p>
        </div>

        <div className="chrome-hairline w-full mb-10" aria-hidden="true" />

        {/* Two-Column Editorial Broadsheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Magazine Index Rail (Desktop only sticky) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-[#362420] text-[#FAF6F2] chrome-ring p-6 sm:p-7 space-y-6">
            <div className="space-y-1.5 border-b border-[#D8DFE8]/20 pb-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E6B8C7] font-semibold">
                <StarSparkleIcon metallic className="w-3.5 h-3.5 shrink-0" />
                <span>Editorial Index</span>
              </div>
              <p className="text-xs text-[#FAF6F2]/85 leading-relaxed">
                Select any chapter to jump directly to its styling breakdown.
              </p>
            </div>

            <nav aria-label="Style Almanac Questions" className="space-y-1.5">
              {STYLE_ALMANAC_ENTRIES.map((entry) => {
                const isSelected = activeId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-current={isSelected ? 'location' : undefined}
                    onClick={() => handleJump(entry.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-baseline gap-3 text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#E6B8C7] text-[#49332E] font-semibold'
                        : 'text-[#FAF6F2]/85 hover:bg-[#FAF6F2]/10 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span className="tabular-nums text-[11px] opacity-85 shrink-0">
                      {entry.indexLabel}
                    </span>
                    <span className="leading-snug">{entry.question}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#D8DFE8]/20">
              <button
                type="button"
                onClick={() => navigate({ view: 'shop', category: 'all', collection: 'all' })}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-chrome-silver text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer transition-transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Shop Y2K Wardrobe</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </aside>

          {/* Right Editorial Q&A Broadsheet */}
          <div className="lg:col-span-8 rounded-3xl bg-[#FAF6F2] text-[#000000] atelier-frame overflow-hidden divide-y divide-[#49332E]/15 shadow-2xl">
            {STYLE_ALMANAC_ENTRIES.map((entry, idx) => (
              <article
                key={entry.id}
                id={entry.id}
                className={`scroll-mt-24 p-6 sm:p-10 transition-colors ${
                  idx % 2 === 1 ? 'bg-[#FFFFFF]/70' : 'bg-[#FAF6F2]'
                }`}
              >
                {/* Unboxed Editorial Chapter Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#49332E]/85 font-semibold mb-3">
                  <span className="tabular-nums">{entry.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.topicLabel}</span>
                </div>

                {/* Semantic H2 Question Heading */}
                <h2 className="font-pixel text-2xl sm:text-3xl text-[#49332E] leading-[1.15]">
                  {entry.question}
                </h2>

                {/* Short Answer Directly Below H2 */}
                <p className="mt-4 text-base sm:text-lg font-medium text-[#49332E] leading-relaxed">
                  {entry.shortAnswer}
                </p>

                {/* Detailed Answer in Separate Paragraph */}
                <p className="mt-3 text-sm sm:text-[15px] text-[#000000]/85 leading-[1.8]">
                  {entry.detailedAnswer}
                </p>

                {/* Subtle Editorial Shop Link */}
                <div className="mt-5 pt-4 border-t border-[#D8DFE8] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        view: 'shop',
                        category: entry.shopCategory || 'all',
                        collection: 'all',
                      })
                    }
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#49332E] hover:bg-[#E6B8C7]/45 px-3 py-1.5 -ml-3 rounded-full transition-colors cursor-pointer"
                  >
                    <span>{entry.shopLinkText}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
