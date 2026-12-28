import { BUSINESS } from '../data/business';
import type { SastStatus } from '../hooks/useSastStatus';

interface VisitFooterProps {
  sastStatus: SastStatus;
  onCopy: (text: string, toastMessage: string) => void;
}

export function VisitFooter({ sastStatus, onCopy }: VisitFooterProps) {
  return (
    <footer
      id="visit"
      className="bg-crema-100 border-t border-stone-200 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-stone-300/70">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div
                id="footer-status-badge"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-300 text-xs font-semibold text-stone-800 mb-3"
              >
                <span
                  id="footer-status-dot"
                  className={`w-2 h-2 rounded-full ${
                    sastStatus.isOpen
                      ? 'bg-emerald-500 animate-pulse'
                      : 'bg-rose-500'
                  }`}
                />
                <span id="footer-status-text">{sastStatus.statusText}</span>
              </div>
              <h2 className="text-3xl font-bold text-stone-900">
                Find Us in Eastcliff
              </h2>
            </div>

            <div className="space-y-3 text-sm text-stone-700">
              <div className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-white/80 border border-stone-200/80">
                <div>
                  <p className="font-semibold text-xs uppercase tracking-wider font-mono text-crema-600">
                    Address
                  </p>
                  <p>{BUSINESS.address}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(BUSINESS.address, 'Address copied!')}
                  className="shrink-0 px-2.5 py-1.5 rounded-lg bg-crema-100 hover:bg-crema-200 text-crema-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Copy
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/80 border border-stone-200/80">
                  <div>
                    <p className="font-semibold text-xs uppercase tracking-wider font-mono text-crema-600">
                      Phone
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="hover:text-crema-600"
                    >
                      {BUSINESS.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(BUSINESS.phone, 'Phone number copied!')}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-crema-100 hover:bg-crema-200 text-crema-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/80 border border-stone-200/80">
                  <div className="truncate">
                    <p className="font-semibold text-xs uppercase tracking-wider font-mono text-crema-600">
                      WhatsApp
                    </p>
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-crema-600 truncate"
                    >
                      {BUSINESS.whatsappDisplay}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(BUSINESS.whatsappDisplay, 'WhatsApp number copied!')
                    }
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-crema-100 hover:bg-crema-200 text-crema-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-espresso-900 text-white text-sm font-semibold hover:bg-crema-600 transition-colors"
              >
                <span>WhatsApp {BUSINESS.whatsappDisplay}</span>
              </a>
              <a
                href={BUSINESS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 text-stone-800 text-sm font-semibold hover:bg-stone-50 transition-colors"
              >
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Hours Table */}
          <div className="lg:col-span-3">
            <h3 className="font-bold text-stone-900 mb-4">
              Operating Hours (SAST)
            </h3>
            <dl className="space-y-3 text-sm border-t border-stone-300/70 pt-4">
              <div className="flex justify-between">
                <dt className="text-stone-600">Monday – Friday</dt>
                <dd className="font-mono font-semibold text-stone-900">
                  07:30 – 16:00
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-600">Saturday</dt>
                <dd className="font-mono font-semibold text-stone-900">
                  07:30 – 14:00
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-600">Sunday</dt>
                <dd className="font-mono font-semibold text-rose-600">
                  Closed
                </dd>
              </div>
            </dl>
          </div>

          {/* Map Card */}
          <div className="lg:col-span-4">
            <div className="h-full min-h-[200px] rounded-3xl bg-white border border-stone-300/80 p-6 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-crema-600">
                  Coordinates
                </span>
                <h3 className="text-lg font-bold text-stone-900">
                  {BUSINESS.shortAddress}
                </h3>
                <p className="text-sm text-stone-600">
                  Conveniently located in Johannesburg South with free on-site
                  parking and full wheelchair accessibility.
                </p>
              </div>
              <a
                href={BUSINESS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-crema-100 text-crema-700 font-semibold text-sm hover:bg-crema-200 transition-colors"
              >
                <span>Open in Google Maps →</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 The Lab Coffee Bar • Eastcliff, Johannesburg South.</p>
          <p className="font-mono">Crafted with precision &amp; espresso.</p>
        </div>
      </div>
    </footer>
  );
}
