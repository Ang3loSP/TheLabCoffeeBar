import { useState } from 'react';
import { buildWhatsAppUrl } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';

const EVENT_PACKAGES = [
  {
    id: 'Half Package',
    title: 'Half Package',
    subtitle: 'Intimate venue hire, BYO setup',
  },
  {
    id: 'Full Package',
    title: 'Full Package',
    subtitle: 'Venue + catering & coffee bar',
  },
  {
    id: 'Spit Braai',
    title: 'Spit Braai Event',
    subtitle: 'Outdoor/indoor crowd favorite',
  },
  {
    id: 'Year-End Party',
    title: 'Christmas / Year-End Party',
    subtitle: 'Festive corporate or family bash',
  },
] as const;

export function EventBuilder() {
  const [selectedPkg, setSelectedPkg] = useState<string>('Full Package');
  const [guests, setGuests] = useState<number>(30);
  const [decorAddon, setDecorAddon] = useState<boolean>(false);
  const [coffeeAddon, setCoffeeAddon] = useState<boolean>(true);
  const [name, setName] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  function handleSendQuote() {
    const trimmedName = name.trim();
    const lines = [
      `Hi The Lab Coffee Bar! I'd like a quote for a private event:`,
      ``,
      `• Package: ${selectedPkg}`,
      `• Estimated Guests: ${guests}`,
      `• Custom Decor: ${decorAddon ? 'Yes' : 'No'}`,
      `• Dedicated Coffee Bar: ${coffeeAddon ? 'Yes' : 'No'}`,
    ];
    if (date) lines.push(`• Preferred Date: ${date}`);
    if (trimmedName) lines.push(`• Name: ${trimmedName}`);

    window.open(
      buildWhatsAppUrl(lines.join('\n')),
      '_blank',
      'noopener,noreferrer',
    );
  }

  return (
    <section
      id="events"
      className="py-16 sm:py-24 bg-espresso-900 text-crema-50 lab-grid-dark"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'visible' : ''
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crema-400">
              Private Events &amp; Venue Hire
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Build Your Event Package
            </h2>
            <p className="text-stone-300 leading-relaxed">
              Whether it&apos;s a birthday, year-end Christmas party, or a
              legendary <strong className="text-crema-300">spit braai</strong>{' '}
              in Johannesburg South, configure your guest count and extras to
              generate an instant WhatsApp quote request.
            </p>
            <ul className="space-y-2.5 text-sm text-stone-200 pt-2">
              <li className="flex items-center gap-2.5">
                <span className="text-crema-400">✓</span> Indoor &amp; outdoor
                seating with free parking
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-crema-400">✓</span> Wheelchair accessible
                venue &amp; restrooms
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-crema-400">✓</span> Bring your own decor
                or let our team style it
              </li>
            </ul>
          </div>

          {/* Interactive Builder Card */}
          <div className="lg:col-span-7 bg-stone-800/80 border border-stone-700/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            {/* Package Selection */}
            <div>
              <span className="block font-mono text-xs uppercase tracking-wider text-crema-300 mb-2.5">
                1. Select Event Package
              </span>
              <div className="grid sm:grid-cols-2 gap-3" id="event-pkg-grid">
                {EVENT_PACKAGES.map((pkg) => {
                  const isActive = selectedPkg === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg.id)}
                      className={
                        isActive
                          ? 'ev-pkg-btn active text-left p-4 rounded-2xl border border-crema-400 bg-crema-500/20 transition-colors cursor-pointer'
                          : 'ev-pkg-btn text-left p-4 rounded-2xl border border-stone-600 bg-stone-900/60 hover:border-crema-400 transition-colors cursor-pointer'
                      }
                    >
                      <p className="font-bold text-white text-sm">
                        {pkg.title}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isActive ? 'text-crema-200' : 'text-stone-400'
                        }`}
                      >
                        {pkg.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Count Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="guest-slider"
                  className="font-mono text-xs uppercase tracking-wider text-crema-300"
                >
                  2. Estimated Guests
                </label>
                <span
                  id="guest-count-label"
                  className="font-mono text-lg font-bold text-white bg-stone-900 px-3 py-0.5 rounded-lg border border-stone-700"
                >
                  {guests} Guests
                </span>
              </div>
              <input
                id="guest-slider"
                type="range"
                min={10}
                max={80}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-stone-400 mt-1">
                <span>10</span>
                <span>30</span>
                <span>55</span>
                <span>80</span>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div>
              <span className="block font-mono text-xs uppercase tracking-wider text-crema-300 mb-2.5">
                3. Optional Add-Ons
              </span>
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-stone-900/70 border border-stone-700 cursor-pointer hover:border-crema-400 transition-colors">
                  <span className="text-sm font-medium text-white">
                    Custom Decor Setup
                  </span>
                  <input
                    id="addon-decor"
                    type="checkbox"
                    checked={decorAddon}
                    onChange={(e) => setDecorAddon(e.target.checked)}
                    className="w-4 h-4 accent-crema-500 rounded"
                  />
                </label>
                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-stone-900/70 border border-stone-700 cursor-pointer hover:border-crema-400 transition-colors">
                  <span className="text-sm font-medium text-white">
                    Dedicated Coffee Bar
                  </span>
                  <input
                    id="addon-coffee"
                    type="checkbox"
                    checked={coffeeAddon}
                    onChange={(e) => setCoffeeAddon(e.target.checked)}
                    className="w-4 h-4 accent-crema-500 rounded"
                  />
                </label>
              </div>
            </div>

            {/* Name & Date */}
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                id="ev-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name (optional)"
                aria-label="Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-crema-400"
              />
              <input
                id="ev-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Preferred Event Date"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-sm text-white focus:outline-none focus:border-crema-400"
              />
            </div>

            <button
              type="button"
              id="send-event-quote-btn"
              onClick={handleSendQuote}
              className="w-full py-3.5 rounded-xl bg-crema-500 text-white font-semibold hover:bg-crema-400 transition-colors shadow-md cursor-pointer"
            >
              Request Quote via WhatsApp →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
