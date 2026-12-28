import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface BrewOption {
  val: string;
  label: string;
  price: number;
}

const SIZE_OPTIONS: BrewOption[] = [
  { val: 'Small', label: 'Small (R30)', price: 0 },
  { val: 'Regular', label: 'Regular (R35)', price: 5 },
  { val: 'Large', label: 'Large (R42)', price: 12 },
];

const MILK_OPTIONS: BrewOption[] = [
  { val: 'Full Cream', label: 'Full Cream', price: 0 },
  { val: 'Low-Fat', label: 'Low-Fat', price: 0 },
  { val: 'Oat', label: 'Oat (+R10)', price: 10 },
  { val: 'Almond', label: 'Almond (+R10)', price: 10 },
];

const SHOT_OPTIONS: BrewOption[] = [
  { val: '1', label: '1 Shot', price: 0 },
  { val: '2', label: '2 Shots', price: 6 },
  { val: '3', label: '3 Shots', price: 12 },
];

const TEMP_OPTIONS: BrewOption[] = [
  { val: 'Hot 65°C', label: 'Hot 65°C', price: 0 },
  { val: 'Iced', label: 'Iced (+R4)', price: 4 },
];

interface BrewCustomizerProps {
  onAddCustomBrew: (item: { id: string; name: string; price: number }) => void;
}

export function BrewCustomizer({ onAddCustomBrew }: BrewCustomizerProps) {
  const [size, setSize] = useState<BrewOption>(SIZE_OPTIONS[1]);
  const [milk, setMilk] = useState<BrewOption>(MILK_OPTIONS[0]);
  const [shots, setShots] = useState<BrewOption>(SHOT_OPTIONS[1]);
  const [temp, setTemp] = useState<BrewOption>(TEMP_OPTIONS[0]);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const base = 30;
  const total = base + size.price + milk.price + shots.price + temp.price;
  const tempCode = temp.val === 'Iced' ? 'IC' : 'H65';
  const formulaCode = `C8H10N4O2-S${shots.val}-${tempCode}`;

  const activeBtnClass =
    'brew-opt active py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border border-espresso-900 bg-espresso-900 text-white cursor-pointer';
  const inactiveBtnClass =
    'brew-opt py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border border-stone-300 bg-white text-stone-700 hover:border-crema-500 cursor-pointer';

  function handleAdd() {
    onAddCustomBrew({
      id: `custom-${formulaCode}-${milk.val}-${size.val}`,
      name: `Custom Brew (${formulaCode}, ${size.val}, ${milk.val})`,
      price: total,
    });
  }

  return (
    <section
      id="customizer"
      className="py-16 sm:py-24 bg-white border-b border-stone-200/80"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'visible' : ''
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crema-600">
                Interactive Brew Lab
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-1">
                Brew Formula Customizer
              </h2>
              <p className="text-stone-600 mt-2">
                Engineer your ideal cup and add your unique formula directly to
                your takeaway tray.
              </p>
            </div>

            <div className="space-y-5 bg-crema-50 p-6 sm:p-8 rounded-3xl border border-stone-200">
              {/* Size */}
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-stone-600 mb-2">
                  1. Vessel Size
                </span>
                <div className="grid grid-cols-3 gap-2.5" id="opt-size">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setSize(opt)}
                      className={
                        size.val === opt.val ? activeBtnClass : inactiveBtnClass
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Milk */}
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-stone-600 mb-2">
                  2. Milk Base
                </span>
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                  id="opt-milk"
                >
                  {MILK_OPTIONS.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setMilk(opt)}
                      className={
                        milk.val === opt.val ? activeBtnClass : inactiveBtnClass
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shots & Temp */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <span className="block font-mono text-xs uppercase tracking-wider text-stone-600 mb-2">
                    3. Espresso Shots
                  </span>
                  <div className="grid grid-cols-3 gap-2" id="opt-shots">
                    {SHOT_OPTIONS.map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setShots(opt)}
                        className={
                          shots.val === opt.val
                            ? activeBtnClass
                            : inactiveBtnClass
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase tracking-wider text-stone-600 mb-2">
                    4. Temperature
                  </span>
                  <div className="grid grid-cols-2 gap-2" id="opt-temp">
                    {TEMP_OPTIONS.map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setTemp(opt)}
                        className={
                          temp.val === opt.val
                            ? activeBtnClass
                            : inactiveBtnClass
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Formula Readout Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-espresso-900 text-crema-50 p-6 sm:p-8 shadow-2xl border border-stone-800 relative overflow-hidden">
              <div className="absolute inset-0 lab-grid-dark opacity-50 pointer-events-none" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-stone-700 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-crema-400">
                      Generated Formula
                    </p>
                    <h3
                      id="formula-code"
                      className="font-mono text-xl sm:text-2xl font-bold text-white mt-1"
                    >
                      {formulaCode}
                    </h3>
                  </div>
                  <span
                    id="formula-price"
                    className="font-mono text-2xl font-extrabold text-crema-300"
                  >
                    R{total}
                  </span>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <dt className="text-stone-400">Size</dt>
                    <dd id="summary-size" className="font-semibold text-white">
                      {size.val}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <dt className="text-stone-400">Milk Base</dt>
                    <dd id="summary-milk" className="font-semibold text-white">
                      {milk.val}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <dt className="text-stone-400">Espresso Dose</dt>
                    <dd id="summary-shots" className="font-semibold text-white">
                      {shots.val} Shot{shots.val === '1' ? '' : 's'}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <dt className="text-stone-400">Temperature</dt>
                    <dd id="summary-temp" className="font-semibold text-white">
                      {temp.val}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  id="add-custom-coffee-btn"
                  onClick={handleAdd}
                  className="w-full py-3.5 rounded-xl bg-crema-500 text-white font-semibold hover:bg-crema-400 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Add Custom Brew to Tray</span>
                  <span
                    id="add-btn-price"
                    className="font-mono text-xs bg-black/20 px-2 py-0.5 rounded-md"
                  >
                    R{total}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
