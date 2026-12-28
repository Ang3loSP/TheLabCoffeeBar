import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import type { SastStatus } from '../hooks/useSastStatus';

interface HeroProps {
  sastStatus: SastStatus;
  onQuickAdd: (id: string) => void;
}

function useAnimatedCounter(target: number, decimals = 0, durationMs = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    function step(now: number) {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value.toFixed(decimals);
}

const SPECIMENS = [
  {
    id: 'coffee-cap',
    code: 'SPECIMEN 01',
    name: 'Signature Cappuccino',
    badge: '+ Add R35',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 font-medium',
  },
  {
    id: 'br-02',
    code: 'SPECIMEN 02',
    name: 'Lab Breakfast + Free Drink',
    badge: '+ Add R70',
    badgeClass: 'bg-crema-500/20 text-crema-300 font-semibold',
  },
  {
    id: 'hb-01',
    code: 'SPECIMEN 03',
    name: 'Vector Chicken Prego',
    badge: '+ Add R80',
    badgeClass: 'bg-crema-500/20 text-crema-300 font-semibold',
  },
];

export function Hero({ sastStatus, onQuickAdd }: HeroProps) {
  const ratingDisplay = useAnimatedCounter(4.7, 1);
  const reviewsDisplay = useAnimatedCounter(136, 0);
  const tempDisplay = useAnimatedCounter(65, 0);

  return (
    <section
      id="top"
      className="relative lab-grid overflow-hidden border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-22 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live SAST Open/Closed Badge + Rating Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <div
                id="hero-status-badge"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm text-xs font-semibold text-stone-800"
              >
                <span
                  id="hero-status-dot"
                  className={`w-2 h-2 rounded-full ${
                    sastStatus.isOpen
                      ? 'bg-emerald-500 animate-pulse'
                      : 'bg-rose-500'
                  }`}
                />
                <span id="hero-status-text">{sastStatus.statusText}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm text-xs font-semibold text-stone-800">
                <span className="text-amber-500">★</span> 4.7 / 5.0{' '}
                <span className="text-stone-400 font-normal">
                  (136 Google Reviews)
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-crema-100 border border-crema-200 text-xs font-mono text-crema-600">
                C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub> •
                Eastcliff, JHB South
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 leading-[1.08]">
              Coffee &amp; Cuisine, <br className="hidden sm:block" />
              <span className="text-crema-600">Engineered to Perfection.</span>
            </h1>

            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl leading-relaxed">
              Breakfast isn&apos;t just a meal—it&apos;s a deliciously crafted
              science. Welcome to Eastcliff&apos;s favorite neighborhood lab for
              signature cappuccinos, hearty morning synthesis, and high-density
              bun theory.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-espresso-900 text-white font-semibold hover:bg-crema-600 transition-colors shadow-sm"
              >
                <span>Explore Menu</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <a
                href="#customizer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-crema-100 border border-crema-300 text-crema-700 font-semibold hover:bg-crema-200 transition-colors shadow-sm"
              >
                <span>⚗️ Build Custom Coffee</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-stone-300 text-stone-800 font-semibold hover:border-stone-400 hover:bg-stone-50 transition-colors shadow-sm"
              >
                <span>{BUSINESS.phone}</span>
              </a>
            </div>

            {/* Animated Counters Strip */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-lg border-t border-stone-200/80">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-stone-900">
                  <span>{ratingDisplay}</span>
                </p>
                <p className="text-xs text-stone-500">Google Rating</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-stone-900">
                  <span>{reviewsDisplay}</span>+
                </p>
                <p className="text-xs text-stone-500">Google Reviews</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-stone-900">
                  <span>{tempDisplay}</span>°C
                </p>
                <p className="text-xs text-stone-500">Optimal Brew Temp</p>
              </div>
            </div>
          </div>

          {/* Right Visual Card (Lab Specification Card) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-espresso-900 text-crema-50 p-6 sm:p-8 shadow-2xl border border-stone-800 overflow-hidden">
              <div className="absolute inset-0 lab-grid-dark opacity-60 pointer-events-none" />
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between border-b border-stone-700/80 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-crema-400">
                      Daily Formula
                    </p>
                    <h2 className="text-xl font-bold text-white mt-0.5">
                      Lab Report #047
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-crema-500/20 border border-crema-400/30 flex items-center justify-center text-crema-300">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                      <line x1="6" y1="2" x2="6" y2="4" />
                      <line x1="10" y1="2" x2="10" y2="4" />
                      <line x1="14" y1="2" x2="14" y2="4" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-3">
                  {SPECIMENS.map((spec) => (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => onQuickAdd(spec.id)}
                      className="w-full text-left flex items-center justify-between p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700/60 hover:border-crema-400 transition-colors group cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-crema-400">
                          {spec.code}
                        </p>
                        <p className="font-semibold text-white group-hover:text-crema-300 transition-colors">
                          {spec.name}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono ${spec.badgeClass}`}
                      >
                        {spec.badge}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-stone-400 border-t border-stone-700/80">
                  <span>
                    Delivery via <strong className="text-white">Mr D</strong>
                  </span>
                  <span className="font-mono" id="sast-clock">
                    {sastStatus.clockText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
