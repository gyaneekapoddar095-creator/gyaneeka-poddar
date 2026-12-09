import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const DESKTOP_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'coffee', label: 'Our Coffee' },
  { id: 'experience', label: 'Café Experience' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Coffee & Food' },
  { id: 'coffee', label: 'Our Coffee' },
  { id: 'experience', label: 'Café Experience' },
  { id: 'journal', label: 'Journal / Blog' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F3EBDD]/95 backdrop-blur-md border-b border-[#493326]/12'
          : 'bg-[#F3EBDD] border-b border-[#493326]/10'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif-editorial text-xl sm:text-2xl font-semibold tracking-[0.06em] uppercase text-[#493326] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174B3B] cursor-pointer"
        >
          ROAST THEORY
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174B3B] ${
                  isActive
                    ? 'text-[#174B3B]'
                    : 'text-[#493326]/80 hover:text-[#493326]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#174B3B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('menu')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3B] ${
              activePage === 'menu'
                ? 'bg-[#2A1D15] text-[#FFFFFF]'
                : 'bg-[#174B3B] text-[#FFFFFF] hover:bg-[#11382C]'
            }`}
          >
            Explore Our Menu
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#493326] hover:text-[#174B3B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174B3B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-t border-[#493326]/12 px-5 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-3 py-3 text-base font-medium transition-colors cursor-pointer min-h-[44px] flex items-center justify-between ${
                    isActive
                      ? 'text-[#174B3B] bg-[#F3EBDD]'
                      : 'text-[#493326] hover:bg-[#F3EBDD]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs uppercase tracking-widest text-[#174B3B]">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('menu')}
              className="mt-3 w-full py-3.5 px-5 bg-[#174B3B] text-[#FFFFFF] text-sm font-medium tracking-wide text-center hover:bg-[#11382C] transition-colors cursor-pointer min-h-[44px]"
            >
              Explore Our Menu
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
