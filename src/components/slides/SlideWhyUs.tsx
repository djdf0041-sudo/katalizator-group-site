import { motion } from "framer-motion";
import { Eye, Scale, Clock, ShieldCheck, Handshake, Zap } from "lucide-react";

const ADVANTAGES = [
  {
    icon: Eye,
    title: "Оценка при вас",
    desc: "Весь процесс осмотра — на ваших глазах. Никаких «унесём проверить в подсобку». Цифры — открыто.",
  },
  {
    icon: Scale,
    title: "Честные весы",
    desc: "Взвешивание на поверенных весах. Вы можете попросить показать результат и задать любой вопрос.",
  },
  {
    icon: Zap,
    title: "Быстро: 5–15 минут",
    desc: "От приезда до получения денег — не более 15 минут при обычном потоке. Не тратим ваше время.",
  },
  {
    icon: Clock,
    title: "Без записи",
    desc: "Приезжайте в рабочее время без предварительной записи. Звонок заранее — по желанию, не требование.",
  },
  {
    icon: Handshake,
    title: "Реальные цены ДНР",
    desc: "Мы работаем именно в вашем регионе. Цены актуальны для рынка ДНР — без накрутки «за логистику».",
  },
  {
    icon: ShieldCheck,
    title: "Никаких скрытых условий",
    desc: "Что назвали — то и платим. Никаких вычетов «за обработку», «за доставку» или условий постфактум.",
  },
];

export default function SlideWhyUs() {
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
            Честно о себе
          </div>
          <h2
            className="text-white font-black leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            Почему мы
          </h2>
          <p className="text-gray-500 mt-3 text-base max-w-xl">
            Без пустых обещаний. Только то, что реально можете проверить.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADVANTAGES.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-yellow-400/30 hover:bg-yellow-400/[0.03] transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-4 group-hover:bg-yellow-400/20 transition-colors">
                  <Icon className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{adv.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{adv.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          {[
            { val: "ДНР", label: "Работаем по всему региону" },
            { val: "0 ₽", label: "Стоимость оценки" },
            { val: "15 мин", label: "Среднее время приёма" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl border border-white/5 bg-white/[0.02]"
            >
              <div
                className="font-black text-2xl mb-1"
                style={{
                  background: "linear-gradient(135deg, #f5c518, #ffdd57)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.val}
              </div>
              <div className="text-gray-600 text-xs leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
