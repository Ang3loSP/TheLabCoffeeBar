import { useState } from 'react';
import { AMENITIES, REVIEWS } from '../data/reviews';
import { useScrollReveal } from '../hooks/useScrollReveal';

type StarFilter = 'all' | '5' | '4';

export function ReviewsSection() {
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [index, setIndex] = useState(0);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const filtered =
    starFilter === 'all'
      ? REVIEWS
      : REVIEWS.filter((r) => String(r.stars) === starFilter);

  const safeIndex = index >= filtered.length ? 0 : index;
  const activeReview = filtered[safeIndex];
  const starsStr =
    '★'.repeat(activeReview.stars) + '☆'.repeat(5 - activeReview.stars);

  function handlePrev() {
    setIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  }

  function handleNext() {
    setIndex((prev) => (prev + 1) % filtered.length);
  }

  function handleFilterChange(next: StarFilter) {
    setStarFilter(next);
    setIndex(0);
  }

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-white border-b border-stone-200/80"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 reveal ${
          visible ? 'visible' : ''
        }`}
      >
        {/* Amenities Strip */}
        <div>
          <div className="text-center mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crema-600">
              Lab Facilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Comfort &amp; Accessibility
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {AMENITIES.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-2xl bg-crema-50 border border-stone-200/70"
              >
                <div className="text-2xl mb-1.5" aria-hidden="true">
                  {item.icon}
                </div>
                <p className="text-xs font-semibold text-stone-800">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Review Carousel */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crema-600">
                Peer-Reviewed
              </p>
              <h2 className="text-3xl font-bold text-stone-900 mt-1">
                What Locals Say
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Star Filter */}
              <div
                className="inline-flex bg-stone-100 p-1 rounded-xl border border-stone-200 text-xs font-semibold"
                role="tablist"
                aria-label="Filter reviews by rating"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: '5', label: '5★' },
                    { id: '4', label: '4★' },
                  ] as const
                ).map((tab) => {
                  const isActive = starFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleFilterChange(tab.id)}
                      className={
                        isActive
                          ? 'rev-filter px-3 py-1.5 rounded-lg bg-espresso-900 text-white cursor-pointer'
                          : 'rev-filter px-3 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 cursor-pointer'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next */}
              <div className="inline-flex gap-1.5">
                <button
                  type="button"
                  id="rev-prev"
                  aria-label="Previous Review"
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-xl border border-stone-300 bg-white hover:bg-crema-100 flex items-center justify-center text-stone-700 font-bold cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  id="rev-next"
                  aria-label="Next Review"
                  onClick={handleNext}
                  className="w-9 h-9 rounded-xl border border-stone-300 bg-white hover:bg-crema-100 flex items-center justify-center text-stone-700 font-bold cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div
            id="review-carousel"
            className="p-8 rounded-3xl bg-crema-50 border border-stone-200 shadow-sm min-h-[190px] flex flex-col justify-between transition-all"
          >
            <p className="text-lg sm:text-xl text-stone-800 leading-relaxed font-medium">
              &ldquo;{activeReview.text}&rdquo;
            </p>
            <div className="mt-6 pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-stone-900">
                {activeReview.author}
              </span>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
                  aria-label="Review indicators"
                >
                  {filtered.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Show review ${idx + 1}`}
                      onClick={() => setIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-5 bg-espresso-900'
                          : 'w-2 bg-stone-300 hover:bg-stone-400'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-amber-500 tracking-wider">
                  {starsStr}
                </span>
                <span className="font-mono text-xs text-stone-400">
                  {safeIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
