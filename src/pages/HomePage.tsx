import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import {
  BRAND_ASSETS,
  HERO_REEL_FRAMES,
  JOURNAL_ARTICLES,
  MENU_ITEMS,
} from '../data/cafeData';
import { PageId } from '../types';
import {
  CoffeeBranchIllustration,
  EditorialImage,
  TerracottaCupIllustration,
} from '../components/BrandVisuals';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomePage({ onNavigate, onOpenArticle }: HomePageProps) {
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % HERO_REEL_FRAMES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const signatureMenu = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);
  const featuredJournal = JOURNAL_ARTICLES.slice(0, 2);
  const currentFrame = HERO_REEL_FRAMES[activeFrameIdx];

  return (
    <div>
      {/* A. Cinematic Hero Section — Full-Screen Looping Barista Craft Sequence */}
      <section className="relative w-full min-h-[calc(100vh-64px)] lg:min-h-[calc(100vh-72px)] max-h-[920px] flex items-end overflow-hidden bg-[#2A1D15]">
        {HERO_REEL_FRAMES.map((frame, index) => {
          const isCurrent = index === activeFrameIdx;
          return (
            <div
              key={frame.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div className="w-full h-full animate-ken-burns">
                <EditorialImage
                  src={frame.image}
                  alt={frame.alt}
                  fallbackTitle="ROAST THEORY"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          );
        })}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#1D120C]/92 via-[#1D120C]/48 to-[#1D120C]/35"
        />

        {/* Hero Editorial Content */}
        <div className="relative z-20 w-full max-w-[1320px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16 lg:pb-20 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5 text-[#FFFFFF]">
              <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#F3EBDD]/90 font-medium">
                Specialty Coffee · Craft Bakes · Good Conversations
              </p>

              <h1 className="font-serif-editorial text-[clamp(2.65rem,5.2vw,4.75rem)] leading-[1.04] font-semibold tracking-tight text-[#FFFFFF]">
                Good coffee. Better connections.
              </h1>

              <p className="text-base sm:text-xl text-[#F3EBDD]/90 max-w-xl leading-relaxed font-normal">
                A little place to slow down—where shade-grown Indian single-estate coffee meets warm stone-milled bakes and unhurried conversation.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#174B3B] text-[#FFFFFF] text-sm font-medium tracking-wide hover:bg-[#11382C] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EBDD]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#F3EBDD] hover:text-[#FFFFFF] underline underline-offset-8 decoration-[#F3EBDD]/45 hover:decoration-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Read Our Story
                </button>
              </div>
            </div>

            {/* Interactive Loop Reel Chapter Selector */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4 text-[#F3EBDD]">
              <div className="w-full max-w-sm bg-[#2A1D15]/75 backdrop-blur-md border border-[#F3EBDD]/18 p-5 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#F3EBDD]/75 tabular-nums">
                    Craft Reel · {currentFrame.chapter} / 03
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F3EBDD]/90 hover:text-[#FFFFFF] cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-serif-editorial text-xl font-medium text-[#FFFFFF]">
                  {currentFrame.label}
                </p>
                <p className="text-xs leading-relaxed text-[#F3EBDD]/80">
                  {currentFrame.caption}
                </p>

                <div className="pt-1 flex items-center gap-2">
                  {HERO_REEL_FRAMES.map((frame, idx) => (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveFrameIdx(idx)}
                      aria-label={`View reel scene ${frame.label}`}
                      className={`h-1.5 flex-1 transition-all duration-200 cursor-pointer ${
                        idx === activeFrameIdx
                          ? 'bg-[#F3EBDD]'
                          : 'bg-[#F3EBDD]/25 hover:bg-[#F3EBDD]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Brand Philosophy & Indian Roots */}
      <section className="py-20 lg:py-28 bg-[#F3EBDD]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                  Our Philosophy
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326] leading-[1.1]">
                  Rooted in Indian soil. Brewed for unhurried mornings.
                </h2>
                <p className="text-base sm:text-lg text-[#493326]/85 leading-relaxed max-w-xl">
                  <strong className="font-semibold text-[#493326]">Roast</strong> is our devotion to small-batch heat craft—coaxing caramel warmth and fruit clarity from India’s misty coffee hills. <strong className="font-semibold text-[#493326]">Theory</strong> is the quiet science behind water balance, slow extraction, and rooms built for unhurried conversation.
                </p>
              </div>

              <div className="pt-6 border-t border-[#493326]/15 flex items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="font-serif-editorial text-xl font-medium text-[#493326]">
                    Direct from Western &amp; Eastern Ghats
                  </p>
                  <p className="text-sm text-[#493326]/75">
                    Shade-grown Arabica harvested at peak ripeness and roasted weekly.
                  </p>
                </div>
                <CoffeeBranchIllustration className="w-20 h-20 shrink-0" />
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[360px]">
              <div className="w-full h-full overflow-hidden border border-[#493326]/10 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.indianEstate}
                  alt="Shade-grown Indian Arabica coffee harvest in misty Chikmagalur hills"
                  fallbackTitle="Chikmagalur Harvest"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Signature Coffee & Craft Bakes Preview */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE] border-y border-[#493326]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                From the Bar &amp; Oven
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326] leading-[1.1]">
                Daily pours &amp; morning bakes
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#174B3B] hover:text-[#11382C] underline underline-offset-8 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Complete Coffee &amp; Food Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 min-h-[340px]">
              <div className="w-full h-full overflow-hidden border border-[#493326]/10 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.craftBakes}
                  alt="Cardamom morning buns, burnt Basque cheesecake, and country sourdough from our bakehouse"
                  fallbackTitle="ROAST THEORY Bakehouse"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {signatureMenu.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="group text-left p-6 bg-[#F3EBDD] border border-[#493326]/12 hover:border-[#174B3B]/45 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#493326]/70">
                      <span>{item.category}</span>
                      <span className="tabular-nums font-medium text-[#493326]">
                        ₹{item.price}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#493326] group-hover:text-[#174B3B] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#493326]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <p className="pt-5 mt-5 border-t border-[#493326]/10 text-xs text-[#493326]/70">
                    {item.tastingNotes.join(' · ')}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. Specialty Coffee Education Banner */}
      <section className="py-20 lg:py-24 bg-[#174B3B] text-[#F3EBDD]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#F3EBDD]/75 font-medium">
                Coffee Craft &amp; Education
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#FFFFFF] leading-[1.1] tracking-[0.01em]">
                Explore Indian origins &amp; dial in your morning brew
              </h2>
              <p className="text-base sm:text-lg text-[#F3EBDD]/90 leading-relaxed max-w-xl tracking-[0.01em]">
                Discover how elevation, natural fermentation, and water temperature shape every cup—and use our interactive brew guide to calculate exact ratios for V60, AeroPress, Moka Pot, and South Indian Brass Filter.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('coffee')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F3EBDD] text-[#2A1D15] text-sm font-medium hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Open Coffee &amp; Brew Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#F3EBDD]/15">
                <EditorialImage
                  src={BRAND_ASSETS.pouroverRitual}
                  alt="Barista pouring hot water steadily over blooming coffee grounds in a V60 dripper"
                  fallbackTitle="Pour-Over Ritual"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Café Sanctuary & Journal Preview */}
      <section className="py-20 lg:py-28 bg-[#F3EBDD]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-20">
          {/* Sanctuary Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.cafeSanctuary}
                  alt="Sunlit ROAST THEORY café sanctuary with lime walls, forest green woodwork, and communal teak table"
                  fallbackTitle="The Café Sanctuary"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <TerracottaCupIllustration className="w-16 h-16 -ml-2" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Café Experience
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326] leading-[1.1]">
                Built for long chapters and quiet tables
              </h2>
              <p className="text-base text-[#493326]/85 leading-relaxed">
                Warm lime plaster, hand-thrown stoneware, analog vinyl on Friday evenings, and a communal teak table where conversations linger well past the last sip.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('experience')}
                  className="px-6 py-3 bg-[#493326] text-[#FFFFFF] text-sm font-medium hover:bg-[#2A1D15] transition-colors cursor-pointer"
                >
                  Explore the Café Space
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-sm font-medium text-[#174B3B] underline underline-offset-8 cursor-pointer"
                >
                  Hours &amp; Directions
                </button>
              </div>
            </div>
          </div>

          {/* Journal Preview */}
          <div className="pt-16 border-t border-[#493326]/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium mb-2">
                  The Journal
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#493326]">
                  Field notes from estates &amp; the brew bar
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('journal')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#174B3B] underline underline-offset-8 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>All Essays</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredJournal.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="group text-left bg-[#FAF6EE] border border-[#493326]/12 hover:border-[#174B3B]/45 p-7 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <p className="text-xs text-[#493326]/65">
                      {article.category} · {article.date} · {article.readTime}
                    </p>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#493326] group-hover:text-[#174B3B] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#493326]/80 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#174B3B] pt-2">
                    Read Essay <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
