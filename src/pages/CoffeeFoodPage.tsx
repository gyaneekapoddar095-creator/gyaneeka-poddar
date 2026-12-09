import { useState, useMemo } from 'react';
import { Plus, Minus, X, Sparkles } from 'lucide-react';
import { BRAND_ASSETS, MENU_ITEMS } from '../data/cafeData';
import { MenuCategory, MenuItem } from '../types';
import { EditorialImage } from '../components/BrandVisuals';

const CATEGORIES: ('All' | MenuCategory)[] = [
  'All',
  'Espresso Bar',
  'Manual Brews',
  'Signature Drinks',
  'Craft Bakes',
  'All-Day Plates',
];

const DIETARY_FILTERS = ['All', 'Vegan Option', 'Gluten-Friendly'] as const;

export function CoffeeFoodPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [selectedDietary, setSelectedDietary] = useState<(typeof DIETARY_FILTERS)[number]>('All');
  const [inspectedItem, setInspectedItem] = useState<MenuItem | null>(MENU_ITEMS[0]);
  const [tableTray, setTableTray] = useState<Record<string, number>>({});
  const [traySubmitted, setTraySubmitted] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const dietMatch = selectedDietary === 'All' || item.dietary === selectedDietary;
      return catMatch && dietMatch;
    });
  }, [selectedCategory, selectedDietary]);

  const updateTrayQty = (id: string, delta: number) => {
    setTraySubmitted(false);
    setTableTray((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const trayList = useMemo(() => {
    return Object.entries(tableTray)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: MenuItem; qty: number } => entry !== null);
  }, [tableTray]);

  const traySubtotal = useMemo(() => {
    return trayList.reduce((acc, entry) => acc + entry.item.price * entry.qty, 0);
  }, [trayList]);

  return (
    <div className="bg-[#F3EBDD] min-h-screen">
      {/* Header Banner */}
      <section className="pt-14 sm:pt-20 pb-12 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Coffee &amp; Food
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
                Roasted weekly. Baked every dawn.
              </h1>
              <p className="text-base sm:text-lg text-[#493326]/82 leading-relaxed max-w-xl">
                Every espresso and filter pour is brewed from traceable Indian single-estate Arabica, paired with slow-fermented sourdoughs and cardamom-scented bakes.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.craftBakes}
                  alt="Artisanal cardamom buns, Basque burnt cheesecake, and sourdough loaves"
                  fallbackTitle="Craft Bakes & Coffee"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#FAF6EE] border-b border-[#493326]/12 sticky top-16 lg:top-[72px] z-30">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#493326]/65 mr-1">Filter:</span>
            {DIETARY_FILTERS.map((diet) => {
              const active = selectedDietary === diet;
              return (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setSelectedDietary(diet)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#493326] bg-[#493326] text-[#FFFFFF]'
                      : 'border-[#493326]/20 text-[#493326]/80 hover:border-[#493326]/50'
                  }`}
                >
                  {diet}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid + Interactive Pairing & Table Tray */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Cols: Menu Items */}
            <div className="lg:col-span-8 space-y-6">
              {filteredItems.length === 0 ? (
                <div className="p-10 bg-[#FAF6EE] border border-[#493326]/12 text-center space-y-3">
                  <p className="font-serif-editorial text-2xl text-[#493326]">
                    No items match that exact filter combination.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedDietary('All');
                    }}
                    className="px-5 py-2.5 bg-[#174B3B] text-[#FFFFFF] text-xs font-medium cursor-pointer"
                  >
                    Reset Menu Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredItems.map((item) => {
                    const qty = tableTray[item.id] || 0;
                    const isInspected = inspectedItem?.id === item.id;
                    return (
                      <article
                        key={item.id}
                        className={`p-6 bg-[#FAF6EE] border transition-colors flex flex-col justify-between ${
                          isInspected
                            ? 'border-[#174B3B]'
                            : 'border-[#493326]/12 hover:border-[#493326]/35'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <p className="text-xs text-[#493326]/65">
                              {item.category}
                              {item.dietary ? ` · ${item.dietary}` : ''}
                            </p>
                            <span className="text-sm font-semibold text-[#493326] tabular-nums shrink-0">
                              ₹{item.price}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setInspectedItem(item)}
                            className="text-left cursor-pointer group block w-full"
                          >
                            <h2 className="font-serif-editorial text-2xl font-semibold text-[#493326] group-hover:text-[#174B3B] transition-colors">
                              {item.name}
                            </h2>
                          </button>

                          <p className="text-xs font-medium text-[#174B3B]">
                            {item.originOrBase}
                          </p>

                          <p className="text-sm text-[#493326]/82 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-5 mt-5 border-t border-[#493326]/10 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setInspectedItem(item)}
                            className="text-xs font-medium text-[#493326]/75 hover:text-[#174B3B] underline underline-offset-4 cursor-pointer"
                          >
                            Tasting &amp; Pairing
                          </button>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateTrayQty(item.id, 1)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F3EBDD] border border-[#493326]/20 hover:border-[#174B3B] hover:bg-[#174B3B] hover:text-[#FFFFFF] text-xs font-medium text-[#493326] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Tray</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center border border-[#174B3B] bg-[#174B3B] text-[#FFFFFF]">
                              <button
                                type="button"
                                onClick={() => updateTrayQty(item.id, -1)}
                                aria-label={`Remove one ${item.name}`}
                                className="px-2.5 py-1.5 hover:bg-[#11382C] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-medium tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateTrayQty(item.id, 1)}
                                aria-label={`Add one more ${item.name}`}
                                className="px-2.5 py-1.5 hover:bg-[#11382C] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right 4 Cols: Sticky Tasting Notes & Café Table Tray */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-36">
              {inspectedItem && (
                <div className="p-6 bg-[#FAF6EE] border border-[#493326]/15 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                        Barista Tasting Notes
                      </p>
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#493326] mt-1">
                        {inspectedItem.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInspectedItem(null)}
                      aria-label="Close tasting notes"
                      className="text-[#493326]/55 hover:text-[#493326] p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#493326]/10">
                    <p className="text-xs text-[#493326]/65">Flavor Profile</p>
                    <p className="text-sm font-medium text-[#493326]">
                      {inspectedItem.tastingNotes.join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[#493326]/10">
                    <p className="text-xs text-[#493326]/65">Recommended Pairing</p>
                    <p className="text-sm font-medium text-[#174B3B] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{inspectedItem.pairingSuggestion}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Café Table Tray */}
              <div className="p-6 bg-[#2A1D15] text-[#F3EBDD] space-y-5">
                <div className="flex items-center justify-between border-b border-[#F3EBDD]/15 pb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#F3EBDD]/65">
                      Café Table Tray
                    </p>
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#FFFFFF]">
                      Your Tasting List
                    </h3>
                  </div>
                  <span className="text-sm font-medium tabular-nums text-[#F3EBDD]">
                    {trayList.reduce((sum, entry) => sum + entry.qty, 0)} items
                  </span>
                </div>

                {trayList.length === 0 ? (
                  <p className="text-sm text-[#F3EBDD]/75 leading-relaxed">
                    Add drinks or craft bakes from the menu to plan your table order or estimate your café visit.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {trayList.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-[#FFFFFF] truncate">{item.name}</p>
                          <p className="text-xs text-[#F3EBDD]/65 tabular-nums">
                            {qty} × ₹{item.price}
                          </p>
                        </div>
                        <span className="tabular-nums font-medium text-[#F3EBDD]">
                          ₹{item.price * qty}
                        </span>
                      </div>
                    ))}

                    <div className="pt-4 mt-4 border-t border-[#F3EBDD]/15 flex items-center justify-between text-base font-semibold text-[#FFFFFF]">
                      <span>Estimated Total</span>
                      <span className="tabular-nums">₹{traySubtotal}</span>
                    </div>

                    {traySubmitted ? (
                      <div className="p-3.5 bg-[#174B3B] text-[#FFFFFF] text-xs leading-relaxed">
                        Table preference saved for your visit. Share this tasting list with your barista at the Indiranagar bar.
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setTraySubmitted(true)}
                        className="w-full py-3 px-4 bg-[#174B3B] hover:bg-[#11382C] text-[#FFFFFF] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                      >
                        Prepare Table Order Summary
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setTableTray({});
                        setTraySubmitted(false);
                      }}
                      className="w-full text-center text-xs text-[#F3EBDD]/65 hover:text-[#FFFFFF] underline underline-offset-4 cursor-pointer"
                    >
                      Clear Tray
                    </button>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
