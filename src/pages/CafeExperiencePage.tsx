import { useState, FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { BRAND_ASSETS, CAFE_GATHERINGS } from '../data/cafeData';
import { CafeGathering } from '../types';
import {
  EditorialImage,
  TerracottaCupIllustration,
} from '../components/BrandVisuals';

const ATMOSPHERE_NOTES = [
  {
    number: '01.',
    title: 'Earthy Materials & Warm Light',
    copy: 'Breathable lime-washed cream walls, deep forest green fluted wood panelling, and sun-warmed terrazzo floors soften the city outside from the moment you step in.',
  },
  {
    number: '02.',
    title: 'The Long Teak Communal Table',
    copy: 'Designed for open conversation, morning reading, or unhurried remote sketching—beside quiet sunlit window nooks for two.',
  },
  {
    number: '03.',
    title: 'Hand-Thrown Terracotta Vessels',
    copy: 'Every flat white, cortado, and pour-over is served in stoneware thrown by regional potters so warmth lingers comfortably in your hands.',
  },
  {
    number: '04.',
    title: 'Analog Vinyl & Acoustic Calm',
    copy: 'Warm acoustic jazz, classical sitar, and ambient soul played at conversational volume—never competing with the people at your table.',
  },
];

export function CafeExperiencePage() {
  const [selectedGathering, setSelectedGathering] = useState<CafeGathering | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [seatCount, setSeatCount] = useState(1);
  const [formError, setFormError] = useState('');
  const [reservedIds, setReservedIds] = useState<Record<string, number>>({});

  const openRsvp = (gathering: CafeGathering) => {
    setSelectedGathering(gathering);
    setSeatCount(1);
    setFormError('');
  };

  const handleRsvpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedGathering) return;

    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setReservedIds((prev) => ({
      ...prev,
      [selectedGathering.id]: seatCount,
    }));
    setFormError('');
    setSelectedGathering(null);
    setGuestName('');
    setGuestEmail('');
  };

  return (
    <div className="bg-[#F3EBDD]">
      {/* Hero Split */}
      <section className="pt-14 sm:pt-20 pb-16 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
                Café Experience
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
                A little place to slow down.
              </h1>
              <p className="text-base sm:text-lg text-[#493326]/82 leading-relaxed">
                We built ROAST THEORY as a third space where nobody hurries your table—whether you arrive at 7:30 AM for a quiet pour-over or gather with friends around warm bakes at dusk.
              </p>
              <TerracottaCupIllustration className="w-20 h-20 -ml-2 pt-2" />
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.cafeSanctuary}
                  alt="ROAST THEORY flagship café interior with teak communal table, forest green fluted walls, and sunlit windows"
                  fallbackTitle="Indiranagar Sanctuary"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Sensory Dimensions */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
              The Space
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326]">
              Designed around warmth &amp; human connection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {ATMOSPHERE_NOTES.map((item) => (
              <div key={item.number} className="pt-6 border-t border-[#493326]/18 space-y-3">
                <span className="font-serif-editorial text-2xl font-semibold text-[#174B3B] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#493326]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#493326]/82 leading-relaxed">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Gatherings & Slow Sessions */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
              Community Tables
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#493326]">
              Weekly cuppings, bakes &amp; vinyl evenings
            </h2>
            <p className="text-base text-[#493326]/82">
              Intimate small-group sessions hosted around our central teak table. Reserve a spot below—no prior coffee knowledge required.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CAFE_GATHERINGS.map((gathering) => {
              const bookedSeats = reservedIds[gathering.id];
              const seatsRemaining = Math.max(
                0,
                gathering.seatsLeft - (bookedSeats || 0)
              );

              return (
                <article
                  key={gathering.id}
                  className="bg-[#FAF6EE] border border-[#493326]/12 p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <p className="text-xs text-[#174B3B] font-medium">
                      {gathering.cadence} · {seatsRemaining} of {gathering.seatsTotal} seats open
                    </p>
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#493326]">
                      {gathering.title}
                    </h3>
                    <p className="text-xs text-[#493326]/70 tabular-nums">
                      {gathering.dayTime}
                    </p>
                    <p className="text-sm text-[#493326]/82 leading-relaxed pt-1">
                      {gathering.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#493326]/12 space-y-4">
                    <p className="text-xs text-[#493326]/65">
                      Hosted by {gathering.host}
                    </p>

                    {bookedSeats ? (
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#174B3B] bg-[#174B3B]/10 px-4 py-2.5 w-full">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>
                          Reserved ({bookedSeats} {bookedSeats === 1 ? 'seat' : 'seats'}) — Confirmation emailed
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openRsvp(gathering)}
                        className="w-full py-3 px-5 bg-[#174B3B] hover:bg-[#11382C] text-[#FFFFFF] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                      >
                        Reserve a Seat
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reservation Modal */}
      {selectedGathering && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
          className="fixed inset-0 z-50 bg-[#1D120C]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FAF6EE] border border-[#493326]/20 p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#174B3B] font-medium">
                  Reserve Table Seat
                </p>
                <h3
                  id="rsvp-modal-title"
                  className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#493326] mt-1"
                >
                  {selectedGathering.title}
                </h3>
                <p className="text-xs text-[#493326]/70 mt-1 tabular-nums">
                  {selectedGathering.dayTime}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGathering(null)}
                aria-label="Close reservation dialog"
                className="text-[#493326]/65 hover:text-[#493326] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRsvpSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs font-medium text-[#493326]"
                >
                  Your Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Aarav Menon"
                  className="w-full px-3.5 py-2.5 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-email"
                  className="block text-xs font-medium text-[#493326]"
                >
                  Email Address
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rsvp-seats"
                  className="block text-xs font-medium text-[#493326]"
                >
                  Number of Seats
                </label>
                <select
                  id="rsvp-seats"
                  value={seatCount}
                  onChange={(e) => setSeatCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Seat' : 'Seats'}
                    </option>
                  ))}
                </select>
              </div>

              {formError && (
                <p className="text-xs text-[#9B2C2C] font-medium" role="alert">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 bg-[#174B3B] hover:bg-[#11382C] text-[#FFFFFF] text-sm font-medium transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGathering(null)}
                  className="py-3 px-4 border border-[#493326]/20 text-sm text-[#493326] hover:bg-[#F3EBDD] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
