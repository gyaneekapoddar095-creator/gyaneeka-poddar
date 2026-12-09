import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#2A1D15] text-[#F3EBDD] border-t border-[#493326]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F3EBDD]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.06em] uppercase text-[#FFFFFF]">
              ROAST THEORY
            </h2>
            <p className="text-xs tracking-[0.16em] uppercase text-[#F3EBDD]/70">
              Specialty Coffee · Craft Bakes · Good Conversations
            </p>
            <p className="text-sm sm:text-base text-[#F3EBDD]/85 leading-relaxed max-w-md pt-1">
              Good coffee. Better connections. A little place to slow down, rooted in Indian shade-grown estates and honest craft baking.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#F3EBDD]/60 font-medium">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'story' as PageId, label: 'Our Story' },
                { id: 'menu' as PageId, label: 'Coffee & Food' },
                { id: 'coffee' as PageId, label: 'Our Coffee' },
                { id: 'experience' as PageId, label: 'Café Experience' },
                { id: 'journal' as PageId, label: 'Journal / Blog' },
                { id: 'contact' as PageId, label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#F3EBDD]/85 hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Hours Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#F3EBDD]/60 font-medium">
              Flagship Sanctuary
            </p>
            <div className="space-y-2 text-sm text-[#F3EBDD]/85 leading-relaxed">
              <p>14th Main, 4th Cross, Indiranagar</p>
              <p>Bengaluru 560038, India</p>
              <p className="pt-2 tabular-nums text-[#FFFFFF]">
                Daily · 07:30 AM – 09:30 PM
              </p>
              <p className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#F3EBDD] underline underline-offset-4 hover:text-[#FFFFFF] cursor-pointer"
                >
                  hello@roasttheory.in
                </button>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F3EBDD]/65">
          <p>© {new Date().getFullYear()} ROAST THEORY. Crafted with patience in India.</p>
          <p>Single-Estate Indian Arabica · Stone-Milled Bakehouse</p>
        </div>
      </div>
    </footer>
  );
}
