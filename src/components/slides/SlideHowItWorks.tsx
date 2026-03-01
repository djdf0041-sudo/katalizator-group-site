import { motion } from "framer-motion";
import { Car, Microscope, BadgeCheck, Banknote, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: Car,
    num: "01",
    title: "Привозите в пункт",
    desc: "Приезжайте с катализатором или DPF-фильтром на авторынок «Скиф» в Макеевке. Предварительный звонок — по желанию.",
    accent: "Никаких выездов. Только приём в нашем пункте.",
  },
  {
    icon: Microscope,
    num: "02",
    title: "Диагностика при вас",
    desc: "Наш специалист осматривает деталь прямо при вас — проверяет марку металлов, состояние, вес. Процедура занимает 5–15 минут.",
    accent: "Вы видите процесс — всё прозрачно.",
  },
  {
    icon: BadgeCheck,
    num: "03",
    title: "Озвучиваем цену",
    desc: "После проверки называем точную цену выкупа. Никаких скрытых вычетов «за обработку» или условий постфактум.",
    accent: "Цена — окончательная и честная.",
  },
  {
    icon: Banknote,
    num: "04",
    title: "Оплата на месте",
    desc: "Договорились — получаете деньги сразу. Наличными или переводом. Никаких задержек и «перезвоним позже».",
    accent: "Деньги в тот же момент.",
  },
];

export default function SlideHowItWorks() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl"
      >
        {/* Header */}
        <div className="mb-10">
          <div className="text-yellow-400 text-xs font-mono tracking-[0.3em] uppercase mb-3">
            Процесс приёма
          </div>
          <h2
            className="text-white font-black leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            Как это работает
          </h2>
          <p className="text-gray-500 mt-3 text-base max-w-xl">
            Четыре простых шага — от приезда до получения денег.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative p-5 rounded-2xl border border-white/10 bg-white/[0.03] group hover:border-yellow-400/30 transition-all duration-300"
              >
                {/* Number */}
                <div className="text-yellow-400/20 font-black text-5xl absolute top-4 right-5 leading-none select-none">
                  {step.num}
                </div>

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-4 group-hover:bg-yellow-400/20 transition-colors">
                  <Icon className="w-5 h-5 text-yellow-400" />
                </div>

                <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{step.desc}</p>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                  <p className="text-yellow-400/70 text-xs font-medium leading-relaxed">{step.accent}</p>
                </div>

                {/* Arrow connector (not last) */}
                {i < STEPS.length - 1 && i % 2 === 0 && (
                  <div className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-4 h-4 text-yellow-400/40" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 flex items-center gap-3 bg-yellow-400/5 border border-yellow-400/20 rounded-xl px-5 py-3.5"
        >
          <Car className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <p className="text-gray-400 text-sm">
            <span className="text-yellow-300 font-semibold">Напоминаем: </span>
            выездов нет. Приём только в нашем пункте в Макеевке, авторынок «Скиф».
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
