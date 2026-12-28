import { useState } from 'react';
import { BrewCustomizer } from './components/BrewCustomizer';
import { EventBuilder } from './components/EventBuilder';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { Toast } from './components/Toast';
import { TrayDrawer } from './components/TrayDrawer';
import { VisitFooter } from './components/VisitFooter';
import { MENU_ITEMS } from './data/menu';
import { useSastStatus } from './hooks/useSastStatus';
import { useToast } from './hooks/useToast';
import { useTray } from './hooks/useTray';

export function App() {
  const [trayOpen, setTrayOpen] = useState(false);
  const sastStatus = useSastStatus();
  const { message: toastMessage, showToast } = useToast();
  const {
    tray,
    addItem,
    updateQty,
    removeItem,
    clearTray,
    totalQty,
    totalPrice,
    hasLabBreakfast,
  } = useTray();

  function handleQuickAdd(id: string) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    addItem({ id: item.id, name: item.name, price: item.price });
    showToast(`Added ${item.name} to tray`);
  }

  function handleAddCustomBrew(item: { id: string; name: string; price: number }) {
    addItem(item);
    showToast(`Added ${item.name} to tray`);
  }

  async function handleCopy(text: string, msg: string) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast('Could not copy automatically.');
    }
  }

  return (
    <>
      <Navbar trayCount={totalQty} onOpenTray={() => setTrayOpen(true)} />
      <main>
        <Hero sastStatus={sastStatus} onQuickAdd={handleQuickAdd} />
        <MenuSection onQuickAdd={handleQuickAdd} />
        <BrewCustomizer onAddCustomBrew={handleAddCustomBrew} />
        <EventBuilder />
        <ReviewsSection />
      </main>
      <VisitFooter sastStatus={sastStatus} onCopy={handleCopy} />
      <TrayDrawer
        open={trayOpen}
        tray={tray}
        totalPrice={totalPrice}
        hasLabBreakfast={hasLabBreakfast}
        onClose={() => setTrayOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearTray={clearTray}
      />
      <Toast message={toastMessage} />
    </>
  );
}

export default App;
