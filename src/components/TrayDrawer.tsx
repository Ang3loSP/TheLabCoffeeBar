import { useEffect } from 'react';
import { buildWhatsAppUrl } from '../data/business';
import type { TrayItem } from '../hooks/useTray';

interface TrayDrawerProps {
  open: boolean;
  tray: TrayItem[];
  totalPrice: number;
  hasLabBreakfast: boolean;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearTray: () => void;
}

export function TrayDrawer({
  open,
  tray,
  totalPrice,
  hasLabBreakfast,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearTray,
}: TrayDrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleSendOrder() {
    if (tray.length === 0) return;
    const lines = tray.map(
      (i) => `• ${i.qty}x ${i.name} (R${i.price * i.qty})`,
    );
    const freeNote = hasLabBreakfast
      ? '\n(Note: Includes Free Coffee or Juice with Lab Breakfast!)'
      : '';
    const msg = `Hi The Lab Coffee Bar! I'd like to place a takeaway pre-order:\n\n${lines.join('\n')}\n\nTotal: R${totalPrice}${freeNote}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      id="tray-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Your Lab Tray"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm transition-opacity flex"
    >
      <aside className="ml-auto h-full w-full max-w-md bg-crema-50 shadow-2xl flex flex-col border-l border-stone-200 animate-fade-in">
        <div className="p-5 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-white">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema-600">
              Takeaway Pre-Order
            </p>
            <h3 className="text-xl font-bold text-stone-900">Your Lab Tray</h3>
          </div>
          <button
            id="close-tray-btn"
            type="button"
            aria-label="Close Tray"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Complimentary drink reminder */}
        {hasLabBreakfast && (
          <div
            id="free-drink-banner"
            className="mx-5 mt-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs leading-relaxed"
          >
            🎁 <strong>Complimentary Drink Included!</strong> Your{' '}
            <strong>Lab Breakfast (R70)</strong> comes with a free Coffee or
            Juice—mention your choice on WhatsApp.
          </div>
        )}

        <div
          id="tray-items"
          className="flex-1 overflow-y-auto tray-scroll p-5 space-y-3"
        >
          {tray.length === 0 ? (
            <div className="text-center py-14 text-stone-500 text-sm">
              <p className="font-mono text-xs mb-1">TRAY EMPTY</p>
              <p>Add items from the menu or Brew Lab customizer.</p>
            </div>
          ) : (
            tray.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-stone-900 text-sm truncate">
                    {item.name}
                  </p>
                  <p className="font-mono text-xs text-crema-600">
                    R{item.price} each
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.id, -1)}
                    className="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-stone-700 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-semibold w-5 text-center">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-stone-700 cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onRemoveItem(item.id)}
                    className="w-7 h-7 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 font-bold text-sm cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 sm:p-6 border-t border-stone-200 bg-white space-y-4">
          <div className="flex items-center justify-between text-base">
            <span className="font-medium text-stone-600">Estimated Total</span>
            <span
              id="tray-total"
              className="font-mono text-2xl font-extrabold text-stone-900"
            >
              R{totalPrice}
            </span>
          </div>
          <button
            id="send-order-btn"
            type="button"
            disabled={tray.length === 0}
            onClick={handleSendOrder}
            className="w-full py-3.5 rounded-xl bg-espresso-900 text-white font-semibold hover:bg-crema-600 transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Send Takeaway Order via WhatsApp
          </button>
          <button
            id="clear-tray-btn"
            type="button"
            onClick={onClearTray}
            className="w-full text-xs text-stone-500 hover:text-rose-600 font-medium cursor-pointer"
          >
            Clear Tray
          </button>
        </div>
      </aside>
    </div>
  );
}
