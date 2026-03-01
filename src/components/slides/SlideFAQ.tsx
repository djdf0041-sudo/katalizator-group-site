import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Выезжаете?",
    a: "Нет. Выездов нет и не планируется. Приём катализаторов и DPF-фильтров — только в нашем пункте в Макеевке на авторынке «Скиф». Привозите деталь — принимаем, оцениваем и сразу платим.",
    highlight: true,
  },
  {
    q: "Какие катализаторы принимаете?",
    a: "Принимаем катализаторы и сажевые фильтры (DPF) со всех популярных марок: BMW, Mercedes, Toyota, VAG (VW, Audi, Skoda, Seat), Hyundai, Kia, Renault, Nissan, Ford, Mazda, Honda, Opel и другие. Также принимаем нестандартные и грузовые варианты — уточняйте по телефону.",
  },
  {
    q: "Можно привезти снятый катализатор без автомобиля?",
    a: "Да, конечно. Привозите только деталь — этого достаточно. Автомобиль целиком везти не нужно.",
  },
  {
    q: "Как формируется цена?",
    a: "Цена зависит от марки, типа катализатора, состояния, содержания драгметаллов и актуальных котировок рынка. Все параметры проверяются при вас в пункте приёма. Никаких скрытых вычетов.",
  },
  {
    q: "Чем отличается катализатор от сажевого фильтра (DPF)?",
    a: "Катализатор — деталь очистки выхлопа, устанавливается на бензиновые и газовые авто. DPF (сажевый фильтр) — устройство на дизельных авто для улавливания сажи. Принимаем оба типа, но цена разная. Если не уверены — привозите, определим на месте.",
  },
  {
    q: "Как быстро происходит оценка?",
    a: "В среднем 5–15 минут. Осмотр проводится при вас. Если деталь стандартная — ещё быстрее.",
  },
  {
    q: "В каком состоянии можно привезти?",
    a: "Принимаем в любом состоянии: целые, треснутые, с оплавлением, битые. Главное — наличие наполнителя. Если наполнитель рассыпан — привозите в любой герметичной упаковке.",
  },
  {
    q: "Как вас найти?",
    a: "Мы находимся в Макеевке, авторынок «Скиф». Точный ориентир — уточняйте по телефону +7-952-845-13-13 или +7-949-13-000-13. Работаем по всему ДНР — но сам пункт приёма один, в Макеевке.",
  },
  {
    q: "Калькулятор показал цену — это гарантия?",
    a: "Нет. Калькулятор даёт только ориентировочный диапазон на основе типичных характеристик. Точная цена определяется исключительно после осмотра детали в пункте приёма. Приезжайте — оценим бесплатно.",
  },
];

function FAQItem({ item, index }: { item: (typeof FAQ_ITEMS)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
        item.highlight
          ? "border-yellow-400/40 bg-yellow-400/5"
          : open
          ? "border-white/20 bg-white/5"
          : "border-white/10 bg-white/[0.02] hover:border-white/20"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <span className={`font-semibold text-sm leading-snug ${item.highlight ? "text-yellow-300" : "text-white"}`}>
          {item.highlight && (
            <span className="inline-flex items-center gap-1.5 bg-yellow-400/20 border border-yellow-400/30 rounded-full px-2.5 py-0.5 text-yellow-400 text-xs font-bold mr-2">
              Важно
            </span>
          )}
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0"
        >
          <ChevronDown className={`w-4 h-4 ${item.highlight ? "text-yellow-400" : "text-gray-500"}`} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-3">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SlideFAQ() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h2 className="text-white text-2xl font-bold leading-tight">Вопросы и ответы</h2>
            <p className="text-gray-500 text-sm">Часто спрашивают</p>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-2">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
