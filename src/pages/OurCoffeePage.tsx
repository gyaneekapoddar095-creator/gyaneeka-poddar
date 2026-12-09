import { useState, useMemo } from 'react';
import { SlidersHorizontal, Flame, Droplets, Timer } from 'lucide-react';
import {
  BRAND_ASSETS,
  BREW_METHODS,
  COFFEE_ESTATES,
} from '../data/cafeData';
import { EditorialImage } from '../components/BrandVisuals';

export function OurCoffeePage() {
  const [selectedEstateId, setSelectedEstateId] = useState(COFFEE_ESTATES[0].id);
  const [selectedMethodId, setSelectedMethodId] = useState(BREW_METHODS[0].id);
  const [doseGrams, setDoseGrams] = useState(BREW_METHODS[0].defaultDose);

  const estate = useMemo(
    () => COFFEE_ESTATES.find((e) => e.id === selectedEstateId) || COFFEE_ESTATES[0],
    [selectedEstateId]
  );

  const method = useMemo(
    () => BREW_METHODS.find((m) => m.id === selectedMethodId) || BREW_METHODS[0],
    [selectedMethodId]
  );

  const handleMethodChange = (id: string) => {
    setSelectedMethodId(id);
    const next = BREW_METHODS.find((m) => m.id === id);
    if (next) setDoseGrams(next.defaultDose);
  };

  const totalWaterMl = Math.round(doseGrams * method.ratio);
  const bloomWaterMl = method.bloomSeconds > 0 ? Math.round(doseGrams * 3) : 0;

  return (
    <div className="bg-[#F3EBDD]">
      {/* Page Hero */}
      <section className="pt-14 sm:pt-20 pb-14 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Our Coffee &amp; Brewing Science
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
                Indian single-estate lots &amp; honest brew craft.
              </h1>
              <p className="text-base sm:text-lg text-[#493326]/82 leading-relaxed max-w-xl">
                Learn what distinguishes high-elevation shade-grown Indian Arabica—and dial in exact water, grind, and bloom ratios for your kitchen counter.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.pouroverRitual}
                  alt="Gooseneck kettle pouring hot water slowly over blooming coffee grounds"
                  fallbackTitle="Single-Estate Pour-Over"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Single-Estate Origin Explorer */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Current Harvest Lots
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326]">
                Explore our partner estates
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {COFFEE_ESTATES.map((item) => {
                const active = item.id === estate.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEstateId(item.id)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#174B3B] text-[#FFFFFF]'
                        : 'bg-[#F3EBDD] text-[#493326] border border-[#493326]/15 hover:border-[#493326]/40'
                    }`}
                  >
                    {item.name.split(' · ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start bg-[#F3EBDD] border border-[#493326]/12 p-7 sm:p-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs text-[#493326]/65">
                  {estate.region} · {estate.state} · {estate.elevation}
                </p>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#493326]">
                  {estate.name}
                </h3>
              </div>

              <p className="text-base text-[#493326]/85 leading-relaxed">
                {estate.story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-[#493326]/12">
                <div>
                  <p className="text-xs text-[#493326]/60">Varietal</p>
                  <p className="text-sm font-medium text-[#493326] mt-1">
                    {estate.varietal}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#493326]/60">Process</p>
                  <p className="text-sm font-medium text-[#493326] mt-1">
                    {estate.process}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#493326]/60">Roast Profile</p>
                  <p className="text-sm font-medium text-[#174B3B] mt-1">
                    {estate.roastLevel}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#493326]/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#493326]/60">Cup Notes</p>
                  <p className="text-sm font-semibold text-[#493326] mt-0.5">
                    {estate.tastingNotes.join(' · ')}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#174B3B] tabular-nums">
                  Whole Bean 250g · ₹{estate.price250g}
                </p>
              </div>
            </div>

            {/* Sensory Balance Chart */}
            <div className="lg:col-span-5 bg-[#FAF6EE] border border-[#493326]/12 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                  Sensory Balance
                </p>
                <p className="text-xs text-[#493326]/70 mt-1">
                  Measured during weekly quality-control cupping
                </p>
              </div>

              <div className="space-y-5">
                {(
                  [
                    ['Sweetness', estate.profile.sweetness],
                    ['Bright Acidity', estate.profile.acidity],
                    ['Body & Mouthfeel', estate.profile.body],
                    ['Floral / Spice Aroma', estate.profile.aroma],
                  ] as const
                ).map(([label, score]) => (
                  <div key={label} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[#493326]">
                      <span>{label}</span>
                      <span className="tabular-nums text-[#174B3B]">{score} / 100</span>
                    </div>
                    <div className="h-2 bg-[#E4D7C3] w-full overflow-hidden">
                      <div
                        className="h-full bg-[#174B3B] transition-all duration-300"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Home Brew Ratio Calculator */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
              Interactive Brew Guide
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326]">
              Dial in your morning cup
            </h2>
            <p className="text-base text-[#493326]/80">
              Select your brewer and adjust your coffee dose to calculate exact water weight, bloom volume, and step-by-step timing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Controls Column */}
            <div className="lg:col-span-5 bg-[#FAF6EE] border border-[#493326]/12 p-6 sm:p-8 space-y-8">
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-[0.16em] text-[#493326]/70 font-medium">
                  01. Choose Brew Method
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {BREW_METHODS.map((m) => {
                    const active = m.id === method.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleMethodChange(m.id)}
                        className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-[#174B3B] text-[#FFFFFF] border-[#174B3B]'
                            : 'bg-[#F3EBDD] text-[#493326] border-[#493326]/15 hover:border-[#493326]/40'
                        }`}
                      >
                        <span className="text-sm font-medium">{m.name}</span>
                        <span
                          className={`text-xs tabular-nums ${
                            active ? 'text-[#F3EBDD]/85' : 'text-[#493326]/65'
                          }`}
                        >
                          1 : {m.ratio}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#493326]/12">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="dose-slider"
                    className="text-xs uppercase tracking-[0.16em] text-[#493326]/70 font-medium"
                  >
                    02. Coffee Dose
                  </label>
                  <span className="font-serif-editorial text-2xl font-semibold text-[#174B3B] tabular-nums">
                    {doseGrams}g
                  </span>
                </div>

                <input
                  id="dose-slider"
                  type="range"
                  min={12}
                  max={45}
                  step={1}
                  value={doseGrams}
                  onChange={(e) => setDoseGrams(Number(e.target.value))}
                  className="w-full accent-[#174B3B] cursor-pointer"
                />

                <div className="flex items-center justify-between text-xs text-[#493326]/65 tabular-nums">
                  <span>12g (Single Cup)</span>
                  <span>24g (Two Cups)</span>
                  <span>45g (Carafe)</span>
                </div>
              </div>
            </div>

            {/* Live Recipe Output */}
            <div className="lg:col-span-7 bg-[#2A1D15] text-[#F3EBDD] p-7 sm:p-10 space-y-8">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#F3EBDD]/65">
                  Calculated Recipe · {method.name}
                </p>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                  {doseGrams}g Coffee to {totalWaterMl}ml Water
                </h3>
                <p className="text-sm text-[#F3EBDD]/80 leading-relaxed">
                  {method.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-y border-[#F3EBDD]/15">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F3EBDD]/65">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Total Water</span>
                  </div>
                  <p className="text-xl font-semibold text-[#FFFFFF] tabular-nums">
                    {totalWaterMl} ml
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F3EBDD]/65">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Temperature</span>
                  </div>
                  <p className="text-xl font-semibold text-[#FFFFFF] tabular-nums">
                    {method.tempC}°C
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F3EBDD]/65">
                    <Timer className="w-3.5 h-3.5" />
                    <span>Brew Time</span>
                  </div>
                  <p className="text-xl font-semibold text-[#FFFFFF] tabular-nums">
                    {method.totalTime}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#F3EBDD]/65">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Grind</span>
                  </div>
                  <p className="text-sm font-medium text-[#FFFFFF] pt-0.5">
                    {method.grind}
                  </p>
                </div>
              </div>

              {bloomWaterMl > 0 && (
                <p className="text-sm text-[#F3EBDD]/90 bg-[#174B3B]/55 border border-[#F3EBDD]/15 px-4 py-3 tabular-nums">
                  Bloom Target: Pour <strong>{bloomWaterMl} ml</strong> gently over grounds for{' '}
                  <strong>{method.bloomSeconds} seconds</strong> before your main pour.
                </p>
              )}

              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#F3EBDD]/65">
                  Step-by-Step Method
                </p>
                <ol className="space-y-3">
                  {method.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-[#F3EBDD]/90 leading-relaxed"
                    >
                      <span className="font-serif-editorial text-lg font-semibold text-[#F3EBDD] tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
