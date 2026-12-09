import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/cafeData';
import { PageId } from '../types';
import {
  CoffeeBranchIllustration,
  EditorialImage,
} from '../components/BrandVisuals';

interface OurStoryPageProps {
  onNavigate: (page: PageId) => void;
}

const STORY_PILLARS = [
  {
    number: '01.',
    title: 'Direct-Trade Indian Estates',
    detail:
      'We partner directly with family-run estates across Chikmagalur, the Nilgiris, and Araku Valley—paying transparent farm-gate premiums and buying micro-lots harvested under native forest shade.',
  },
  {
    number: '02.',
    title: 'Small-Batch Roast Craft',
    detail:
      'Every lot is sample-roasted, cupped blind, and profiled to preserve delicate stone-fruit sweetness, nutty warmth, and clean finishes without masking origin character behind dark char.',
  },
  {
    number: '03.',
    title: 'Stone-Milled Craft Bakes',
    detail:
      'Our pastry kitchen wakes at 4:30 AM to ferment 36-hour country sourdough, laminate cultured butter with freshly pounded Idukki cardamom, and bake heritage khapli wheat viennoiserie.',
  },
  {
    number: '04.',
    title: 'Spaces Built for Conversation',
    detail:
      'No rushed counter music or cramped tables. Every room pairs warm lime plaster, teak communal seating, and acoustic calm so a quick espresso naturally turns into a unhurried hour.',
  },
];

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  return (
    <div className="bg-[#F3EBDD]">
      {/* Editorial Header */}
      <section className="pt-16 sm:pt-24 pb-14 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Our Story
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
                Where Indian soil meets unhurried café craft.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-base text-[#493326]/80 leading-relaxed">
                ROAST THEORY began with a simple belief: Indian coffee deserves to be celebrated where it is grown—and shared in rooms that invite people to slow down.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Estate Visual */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="aspect-[16/9] max-h-[620px] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
            <EditorialImage
              src={BRAND_ASSETS.indianEstate}
              alt="Ripe crimson coffee cherries harvested beneath silver oak canopy in Chikmagalur"
              fallbackTitle="Indian Coffee Heritage"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-4 text-xs text-[#493326]/65">
            Chikmagalur &amp; Baba Budangiri Hills · Shade-grown Arabica at 1,350–1,500 meters above sea level.
          </p>
        </div>
      </section>

      {/* The Dual Name Story */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-y border-[#493326]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <CoffeeBranchIllustration className="w-24 h-24 -ml-2" />
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#493326]">
                Two words, one shared ritual.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3 pt-2 border-t border-[#493326]/15">
                <p className="text-xs uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                  Roast · Craft &amp; Origin
                </p>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#493326]">
                  Rooted in Indian estates &amp; small-batch fire
                </h3>
                <p className="text-sm sm:text-base text-[#493326]/82 leading-relaxed">
                  From the mineral-rich slopes of the Western Ghats to the drum roaster warming each morning’s batch, “Roast” reminds us that great coffee is agricultural craft first. Every profile honors monsoon rain, canopy shade, and the hands that pick each ripe cherry.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#493326]/15">
                <p className="text-xs uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                  Theory · Precision &amp; Gathering
                </p>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#493326]">
                  Curiosity, patience &amp; hospitality
                </h3>
                <p className="text-sm sm:text-base text-[#493326]/82 leading-relaxed">
                  “Theory” celebrates the quiet craft behind water chemistry, grind geometry, and slow sourdough fermentation—paired with approachable hospitality so whether you order a hand-poured V60 or a jaggery cortado, you feel right at home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
              How We Work
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326]">
              Four promises behind every cup and loaf
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {STORY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="pt-6 border-t border-[#493326]/18 space-y-3"
              >
                <span className="font-serif-editorial text-2xl text-[#174B3B] font-semibold tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#493326]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#493326]/82 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 bg-[#174B3B] text-[#F3EBDD]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              Come taste what we’re roasting this week.
            </h2>
            <p className="text-sm sm:text-base text-[#F3EBDD]/85">
              Explore our seasonal espresso bar, manual filter pours, and fresh morning bakehouse menu.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F3EBDD] text-[#2A1D15] text-sm font-medium hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('coffee')}
              className="px-6 py-3.5 border border-[#F3EBDD]/40 text-[#FFFFFF] text-sm font-medium hover:border-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              See Partner Estates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
