import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/cafeData';
import { JournalArticle } from '../types';
import {
  CoffeeBranchIllustration,
  EditorialImage,
} from '../components/BrandVisuals';

interface JournalPageProps {
  initialArticleId: string | null;
  onClearInitialArticle: () => void;
}

const CATEGORIES = [
  'All',
  'Origin & Farms',
  'Brew Craft',
  'Bakehouse',
  'Slow Living',
] as const;

export function JournalPage({
  initialArticleId,
  onClearInitialArticle,
}: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    initialArticleId
  );

  const activeArticle: JournalArticle | undefined = useMemo(() => {
    const idToFind = activeArticleId ?? initialArticleId;
    return JOURNAL_ARTICLES.find((a) => a.id === idToFind);
  }, [activeArticleId, initialArticleId]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const handleCloseReader = () => {
    setActiveArticleId(null);
    onClearInitialArticle();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (id: string) => {
    setActiveArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    const currentIndex = JOURNAL_ARTICLES.findIndex(
      (a) => a.id === activeArticle.id
    );
    const nextArticle =
      JOURNAL_ARTICLES[(currentIndex + 1) % JOURNAL_ARTICLES.length];

    return (
      <article className="bg-[#FAF6EE] min-h-screen py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
          <button
            type="button"
            onClick={handleCloseReader}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#174B3B] hover:text-[#11382C] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Essays</span>
          </button>

          <header className="space-y-4 pt-2 border-b border-[#493326]/12 pb-8">
            <p className="text-xs text-[#493326]/65">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </p>
            <h1 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#493326] leading-[1.1]">
              {activeArticle.title}
            </h1>
            <p className="text-sm text-[#493326]/75">
              By {activeArticle.author}
            </p>
          </header>

          {activeArticle.imageUrl && (
            <div className="aspect-[16/10] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
              <EditorialImage
                src={activeArticle.imageUrl}
                alt={activeArticle.imageAlt || activeArticle.title}
                fallbackTitle={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-6 text-base sm:text-lg text-[#493326]/88 leading-[1.8]">
            {activeArticle.paragraphs.map((para, idx) => (
              <div key={idx} className="space-y-6">
                <p>{para}</p>
                {idx === 0 && (
                  <blockquote className="my-8 py-6 border-y border-[#493326]/18 font-serif-editorial text-2xl sm:text-3xl italic text-[#174B3B] leading-snug text-center px-4">
                    “{activeArticle.pullQuote}”
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          <div className="pt-10 mt-12 border-t border-[#493326]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#493326]/60">
                Continue Reading
              </p>
              <p className="font-serif-editorial text-2xl font-semibold text-[#493326] mt-1">
                {nextArticle.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenArticle(nextArticle.id)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#174B3B] text-[#FFFFFF] text-xs font-medium hover:bg-[#11382C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Read Next Essay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#F3EBDD] min-h-screen">
      {/* Header */}
      <section className="pt-14 sm:pt-20 pb-12 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                ROAST THEORY Journal
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
                Essays on origin, craft baking &amp; slower mornings.
              </h1>
            </div>
            <CoffeeBranchIllustration className="w-20 h-20 hidden md:block shrink-0" />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#FAF6EE] border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#174B3B] text-[#FFFFFF]'
                    : 'text-[#493326]/80 hover:text-[#493326] hover:bg-[#F3EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => {
              const isLead = index === 0 && selectedCategory === 'All';
              return (
                <article
                  key={article.id}
                  className={`bg-[#FAF6EE] border border-[#493326]/12 hover:border-[#174B3B]/45 transition-colors flex flex-col justify-between ${
                    isLead ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    {article.imageUrl ? (
                      <div
                        className={`overflow-hidden border-b border-[#493326]/10 bg-[#E4D7C3] ${
                          isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <EditorialImage
                          src={article.imageUrl}
                          alt={article.imageAlt || article.title}
                          fallbackTitle={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="p-7 pb-0">
                        <p className="font-serif-editorial italic text-xl text-[#174B3B] border-b border-[#493326]/12 pb-5">
                          “{article.pullQuote}”
                        </p>
                      </div>
                    )}

                    <div className="p-7 space-y-3">
                      <p className="text-xs text-[#493326]/65">
                        {article.category} · {article.date} · {article.readTime}
                      </p>
                      <h2
                        className={`font-serif-editorial font-semibold text-[#493326] leading-snug ${
                          isLead ? 'text-3xl sm:text-4xl' : 'text-2xl'
                        }`}
                      >
                        {article.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#493326]/80 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-2 flex items-center justify-between">
                    <span className="text-xs text-[#493326]/65">
                      By {article.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenArticle(article.id)}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#174B3B] hover:text-[#11382C] cursor-pointer"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
