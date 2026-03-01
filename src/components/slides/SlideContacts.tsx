import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";

// ↓ Замените эти ссылки на ваши реальные аккаунты
const TELEGRAM_LINK = "https://t.me/YOUR_TELEGRAM_USERNAME";
const WHATSAPP_LINK = "https://wa.me/79528451313";

export default function SlideContacts() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="mb-10">
          <div className="text-yellow-400 text-xs font-mono tracking-[0.3em] uppercase mb-3">
            Связаться с нами
          </div>
          <h2
            className="text-white font-black leading-none"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            Контакты
          </h2>
          <p className="text-gray-500 mt-3 text-base">
            Привозите деталь или задайте вопрос заранее — по телефону или мессенджеру.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-400 text-xs uppercase tracking-widest">Адрес пункта</span>
            </div>
            <p className="text-white font-bold text-base leading-snug mb-1">
              Макеевка, ДНР
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Авторынок <span className="text-white">«Скиф»</span>
            </p>
            <p className="text-yellow-400/60 text-xs mt-3">
              Точный ориентир — уточняйте по телефону
            </p>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-400 text-xs uppercase tracking-widest">Режим работы</span>
            </div>
            <p className="text-white font-bold text-base mb-1">Пн — Сб</p>
            <p className="text-yellow-300 text-xl font-black">09:00 – 18:00</p>
            <p className="text-gray-600 text-sm mt-2">Воскресенье — выходной</p>
          </motion.div>
        </div>

        {/* Phones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] mb-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Phone className="w-4 h-4 text-yellow-400" />
            <span className="text-gray-400 text-xs uppercase tracking-widest">Телефоны</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+79528451313"
              className="flex items-center gap-3 p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/20 hover:bg-yellow-400/20 transition-colors group"
            >
              <Phone className="w-4 h-4 text-yellow-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-yellow-300 font-mono font-bold text-sm">
                  +7-952-845-13-13
                </div>
                <div className="text-gray-600 text-xs">Основной</div>
              </div>
            </a>
            <a
              href="tel:+79491300013"
              className="flex items-center gap-3 p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/20 hover:bg-yellow-400/20 transition-colors group"
            >
              <Phone className="w-4 h-4 text-yellow-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-yellow-300 font-mono font-bold text-sm">
                  +7-949-13-000-13
                </div>
                <div className="text-gray-600 text-xs">Дополнительный</div>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Messengers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 p-4 rounded-2xl border transition-all duration-300 group font-bold text-sm"
            style={{
              borderColor: "rgba(37,99,235,0.4)",
              background: "rgba(37,99,235,0.1)",
              color: "#93c5fd",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.1)";
            }}
          >
            <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            Telegram
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 p-4 rounded-2xl border transition-all duration-300 group font-bold text-sm"
            style={{
              borderColor: "rgba(34,197,94,0.4)",
              background: "rgba(34,197,94,0.1)",
              color: "#86efac",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(34,197,94,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(34,197,94,0.1)";
            }}
          >
            <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
            WhatsApp
          </a>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-center p-5 rounded-2xl border border-yellow-400/20 bg-yellow-400/5"
        >
          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-yellow-400 font-bold">Приём — только в пункте.</span>
            {" "}Привозите катализатор или DPF-фильтр в Макеевку, авторынок «Скиф».
            Оценка бесплатная, оплата сразу на месте. Работаем по всему ДНР.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
