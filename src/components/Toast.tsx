interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl bg-espresso-900 text-crema-50 text-xs sm:text-sm font-medium shadow-xl border border-stone-700 animate-fade-in"
    >
      {message}
    </div>
  );
}
