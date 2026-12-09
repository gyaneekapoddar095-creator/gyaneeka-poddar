import { useState, FormEvent } from 'react';
import { Check, MapPin, Clock, Mail, Phone } from 'lucide-react';
import { BRAND_ASSETS } from '../data/cafeData';
import { EditorialImage } from '../components/BrandVisuals';

const ENQUIRY_TOPICS = [
  'Table Visit & Group Seating',
  'Private Café Gathering',
  'Wholesale Roasted Beans',
  'Careers & Barista Guild',
] as const;

export function ContactPage() {
  const [topic, setTopic] = useState<(typeof ENQUIRY_TOPICS)[number]>(ENQUIRY_TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    topic: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name so we know who to greet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setError('Please write a brief note (at least 10 characters) about your enquiry.');
      return;
    }

    setError('');
    setSubmittedSummary({ name: cleanName, topic });
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-[#F3EBDD] min-h-screen">
      {/* Header */}
      <section className="pt-14 sm:pt-20 pb-12 border-b border-[#493326]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#174B3B] font-medium">
              Contact &amp; Visit
            </p>
            <h1 className="font-serif-editorial text-4xl sm:text-6xl font-semibold text-[#493326] leading-[1.06]">
              Pull up a chair at our Indiranagar sanctuary.
            </h1>
            <p className="text-base sm:text-lg text-[#493326]/82 leading-relaxed">
              Whether you’re planning a quiet morning visit, inquiring about wholesale Indian single-estate beans, or hosting an intimate evening gathering, we would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Address, Hours, & Architectural Preview */}
            <div className="lg:col-span-5 space-y-8">
              <div className="aspect-[4/3] overflow-hidden border border-[#493326]/12 bg-[#E4D7C3]">
                <EditorialImage
                  src={BRAND_ASSETS.cafeSanctuary}
                  alt="Warm sunlit interior of ROAST THEORY café in Indiranagar, Bengaluru"
                  fallbackTitle="ROAST THEORY Indiranagar"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#FAF6EE] border border-[#493326]/12 p-7 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#174B3B] mt-1 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#493326]/65 font-medium">
                      Flagship Address
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#493326]">
                      No. 42, 14th Main, 4th Cross
                    </p>
                    <p className="text-sm text-[#493326]/80">
                      HAL 2nd Stage, Indiranagar, Bengaluru 560038
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#493326]/10">
                  <Clock className="w-4 h-4 text-[#174B3B] mt-1 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#493326]/65 font-medium">
                      Café &amp; Bakehouse Hours
                    </p>
                    <p className="text-sm text-[#493326] tabular-nums">
                      Monday – Friday · 07:30 AM – 09:30 PM
                    </p>
                    <p className="text-sm text-[#493326] tabular-nums">
                      Saturday – Sunday · 07:00 AM – 10:30 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#493326]/10">
                  <Mail className="w-4 h-4 text-[#174B3B] mt-1 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#493326]/65 font-medium">
                      Direct Contact
                    </p>
                    <p className="text-sm text-[#493326]">hello@roasttheory.in</p>
                    <p className="text-sm text-[#493326]/80 tabular-nums flex items-center gap-1.5 pt-0.5">
                      <Phone className="w-3.5 h-3.5 text-[#174B3B]" />
                      <span>+91 80 4128 7390</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Enquiry Form */}
            <div className="lg:col-span-7 bg-[#FAF6EE] border border-[#493326]/12 p-7 sm:p-10">
              {submittedSummary ? (
                <div className="py-10 space-y-5">
                  <div className="w-12 h-12 bg-[#174B3B] text-[#FFFFFF] flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                    Message Received
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#493326]">
                    Thank you, {submittedSummary.name}.
                  </h2>
                  <p className="text-base text-[#493326]/82 leading-relaxed max-w-lg">
                    Your note regarding <strong>{submittedSummary.topic}</strong> has reached our café team. We reply to every message personally within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-6 py-3 bg-[#174B3B] text-[#FFFFFF] text-xs font-medium tracking-wide hover:bg-[#11382C] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2 pb-4 border-b border-[#493326]/12">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#174B3B] font-medium">
                      Write to Us
                    </p>
                    <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#493326]">
                      Send an enquiry
                    </h2>
                  </div>

                  {/* Topic Selector */}
                  <div className="space-y-2.5">
                    <span className="block text-xs font-medium text-[#493326]/75">
                      What can we help with?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ENQUIRY_TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={`text-left px-4 py-3 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#174B3B] text-[#FFFFFF] border-[#174B3B]'
                                : 'bg-[#F3EBDD] text-[#493326] border-[#493326]/15 hover:border-[#493326]/40'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#493326]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#493326]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#493326]"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full px-4 py-3 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#493326]"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your visit, event dates, or wholesale needs..."
                      className="w-full px-4 py-3 bg-[#F3EBDD] border border-[#493326]/20 text-sm text-[#493326] focus:outline-none focus:border-[#174B3B] resize-y"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#9B2C2C]" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#174B3B] hover:bg-[#11382C] text-[#FFFFFF] text-sm font-medium tracking-wide transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
