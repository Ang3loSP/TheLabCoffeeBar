import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../data/menu';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface MenuSectionProps {
  onQuickAdd: (id: string) => void;
}

export function MenuSection({ onQuickAdd }: MenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const q = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = activeFilter === 'all' || item.cat === activeFilter;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-crema-50 border-b border-stone-200/80"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crema-600">
              The Formula Sheet
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-1">
              Interactive Menu
            </h2>
            <p className="text-stone-600 mt-1.5 text-sm sm:text-base">
              Filter, search, and add items to your tray for a quick WhatsApp
              takeaway order.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <svg
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prego, breakfast, coffee..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-crema-500 shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat.id)}
                className={
                  isActive
                    ? 'filter-pill px-4 py-2 rounded-xl text-sm font-semibold bg-espresso-900 text-white shadow-sm transition-all cursor-pointer'
                    : 'filter-pill px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-stone-300 text-stone-700 hover:border-crema-500 transition-all cursor-pointer'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {filtered.length === 0 ? (
          <div
            id="menu-empty"
            className="text-center py-12 bg-white rounded-3xl border border-stone-200"
          >
            <p className="font-mono text-sm text-stone-500">
              No formulas match your search. Try another keyword!
            </p>
          </div>
        ) : (
          <div
            id="menu-grid"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item) => (
              <article
                key={item.id}
                className={`${
                  item.featured
                    ? 'bg-espresso-900 text-crema-50 border-stone-800'
                    : 'bg-white text-stone-900 border-stone-200'
                } rounded-3xl p-6 border shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs ${
                          item.featured
                            ? 'text-crema-300 bg-stone-800'
                            : 'text-crema-600 bg-crema-100'
                        } px-2.5 py-1 rounded-lg`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                          item.featured
                            ? 'bg-crema-500/20 text-crema-300'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <span
                      className={`text-xl font-bold font-mono ${
                        item.featured ? 'text-crema-300' : 'text-stone-900'
                      }`}
                    >
                      R{item.price}
                    </span>
                  </div>
                  <h3
                    className={`text-lg font-bold ${
                      item.featured ? 'text-white' : 'text-stone-900'
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={`${
                      item.featured ? 'text-stone-300' : 'text-stone-600'
                    } mt-2 text-sm leading-relaxed`}
                  >
                    {item.desc}
                  </p>
                </div>
                <div
                  className={`mt-5 pt-4 border-t ${
                    item.featured ? 'border-stone-700/80' : 'border-stone-100'
                  } flex justify-end`}
                >
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      item.featured
                        ? 'bg-crema-500 text-white hover:bg-crema-400'
                        : 'bg-espresso-900 text-white hover:bg-crema-600'
                    }`}
                  >
                    + Add to Tray
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
