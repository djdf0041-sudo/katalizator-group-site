import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ChevronDown, Upload, Info } from "lucide-react";
import {
  CAR_BRANDS,
  BRAND_LABELS,
  calculatePrice,
  type CarBrand,
  type CatType,
} from "../../data/calculatorData";

export default function SlideCalculator() {
  const [brand, setBrand] = useState<CarBrand | "">("");
  const [catType, setCatType] = useState<CatType>("catalyst");
  const [volume, setVolume] = useState<string>("");
  const [photoNote, setPhotoNote] = useState("");
  const [result, setResult] = useState<{ min: number; max: number } | null>(null);
  const [calculated, setCalculated] = useState(false);

  const canCalc = brand !== "";

  const handleCalc = () => {
    if (!brand) return;
    const vol = volume !== "" ? parseFloat(volume) : null;
    const range = calculatePrice(brand as CarBrand, catType, vol && !isNaN(vol) ? vol : null);
    setResult(range);
    setCalculated(true);
  };

  const fmt = (n: number) => n.toLocaleString("ru-RU");

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h2 className="text-white text-2xl font-bold leading-tight">Калькулятор цены</h2>
            <p className="text-gray-500 text-sm">Примерная оценка — бесплатно</p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Brand */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
              Марка автомобиля <span className="text-yellow-400">*</span>
            </label>
            <div className="relative">
              <select
                value={brand}
                onChange={(e) => { setBrand(e.target.value as CarBrand | ""); setCalculated(false); }}
                className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-yellow-400/50 transition-colors cursor-pointer"
              >
                <option value="" className="bg-zinc-900">— Выберите марку —</option>
                {CAR_BRANDS.map((b) => (
                  <option key={b} value={b} className="bg-zinc-900">
                    {BRAND_LABELS[b]}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
              Тип детали <span className="text-yellow-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { val: "catalyst", label: "Катализатор", sub: "бензин / газ" },
                  { val: "dpf", label: "Сажевый фильтр", sub: "DPF / дизель" },
                ] as const
              ).map(({ val, label, sub }) => (
                <button
                  key={val}
                  onClick={() => { setCatType(val); setCalculated(false); }}
                  className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                    catType === val
                      ? "border-yellow-400/60 bg-yellow-400/10"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className={`font-semibold text-sm ${catType === val ? "text-yellow-300" : "text-white"}`}>
                    {label}
                  </div>
                  <div className="text-gray-500 text-xs mt-0.5">{sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Volume */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">
              Объём двигателя (л)
              <span className="ml-2 text-gray-600 normal-case tracking-normal font-normal">— необязательно</span>
            </label>
            <input
              type="number"
              step="0.1"
              min="0.8"
              max="8"
              placeholder="Например: 1.6"
              value={volume}
              onChange={(e) => { setVolume(e.target.value); setCalculated(false); }}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 transition-colors"
            />
          </div>

          {/* Photo / code */}
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Upload className="w-3.5 h-3.5" />
              Код с корпуса / фото
              <span className="ml-1 text-gray-600 normal-case tracking-normal font-normal">— необязательно</span>
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Введите код (напр. 46542A) или опишите деталь"
                value={photoNote}
                onChange={(e) => setPhotoNote(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 transition-colors"
              />
            </div>
            <div className="flex items-start gap-1.5 mt-2">
              <Info className="w-3.5 h-3.5 text-gray-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-600 text-xs leading-relaxed">
                Код с корпуса помогает уточнить оценку. Для точной цены — привозите в пункт приёма.
              </p>
            </div>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: canCalc ? 1.02 : 1 }}
            whileTap={{ scale: canCalc ? 0.97 : 1 }}
            onClick={handleCalc}
            disabled={!canCalc}
            className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 ${
              canCalc
                ? "text-black cursor-pointer hover:shadow-[0_0_30px_rgba(245,197,24,0.4)]"
                : "text-gray-600 cursor-not-allowed bg-white/5 border border-white/10"
            }`}
            style={
              canCalc
                ? {
                    background:
                      "linear-gradient(135deg, #f5c518 0%, #ffdd57 50%, #f0a500 100%)",
                  }
                : undefined
            }
          >
            Рассчитать примерную цену
          </motion.button>
        </div>

        {/* Result */}
        <AnimatePresence>
          {calculated && result && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-6 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 p-6"
            >
              <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">
                Примерная вилка цены
              </div>
              <div
                className="font-black mb-1"
                style={{
                  fontSize: "clamp(2rem, 6vw, 3.5rem)",
                  background: "linear-gradient(135deg, #f5c518, #ffdd57)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                от {fmt(result.min)} до {fmt(result.max)} ₽
              </div>
              <div className="h-px bg-white/10 my-4" />
              <p className="text-gray-400 text-sm leading-relaxed">
                <span className="text-yellow-400/80 font-semibold">Важно: </span>
                Цена точная — после осмотра в пункте. Привозите в магазин на авторынок «Скиф», Макеевка.
                Оценка бесплатна, оплата сразу на месте.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
