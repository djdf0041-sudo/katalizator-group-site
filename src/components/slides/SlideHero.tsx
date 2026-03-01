import { motion } from "framer-motion";
import { ChevronRight, MapPin, Phone } from "lucide-react";

interface Props {
  onNext: () => void;
}

export default function SlideHero({ onNext }: Props) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#f5c518 1px, transparent 1px), linear-gradient(90deg, #f5c518 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,197,24,0.08) 0%, transparent 70%)",
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-yellow-400/20"
          style={{
            width: Math.random() * 6 + 3,
            height: Math.random() * 6 + 3,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [-12, 12, -12],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Logo area */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mb-8 flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-2xl border border-yellow-400/40 bg-yellow-400/10 flex items-center justify-center overflow-hidden">
          <img
            src="/logo.png"
            alt="Katalizator Group"
            className="w-14 h-14 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
        <div>
          <div className="text-yellow-400 text-xs font-mono tracking-[0.3em] uppercase mb-0.5">
            Katalizator
          </div>
          <div className="text-white text-lg font-bold tracking-widest uppercase">
            Group
          </div>
        </div>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        className="text-center font-black leading-none mb-6 px-4"
        style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
      >
        <span className="text-white block">Сдайте</span>
        <span
          className="block"
          style={{
            background: "linear-gradient(135deg, #f5c518 0%, #ffdd57 50%, #f0a500 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          катализатор
        </span>
        <span className="text-white block">выгодно</span>
      </motion.h1>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="text-gray-400 text-center max-w-xl px-6 text-lg leading-relaxed mb-10"
      >
        Честная оценка, оплата на месте. Работаем по всему ДНР.
        <br />
        <span className="text-yellow-400/80">Приём только в пункте — Макеевка, авторынок «Скиф».</span>
      </motion.p>

      {/* Info badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
        className="flex flex-wrap gap-3 justify-center mb-12 px-4"
      >
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2.5">
          <MapPin className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-gray-300">Макеевка, авторынок «Скиф»</span>
        </div>
        <a
          href="tel:+79528451313"
          className="flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-5 py-2.5 hover:bg-yellow-400/20 transition-colors"
        >
          <Phone className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-yellow-300 font-mono">+7-952-845-13-13</span>
        </a>
        <a
          href="tel:+79491300013"
          className="flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-5 py-2.5 hover:bg-yellow-400/20 transition-colors"
        >
          <Phone className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-yellow-300 font-mono">+7-949-13-000-13</span>
        </a>
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        onClick={onNext}
        className="group flex items-center gap-3 text-black font-bold text-lg px-8 py-4 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, #f5c518 0%, #ffdd57 50%, #f0a500 100%)",
          boxShadow: "0 0 40px rgba(245,197,24,0.4)",
        }}
      >
        Узнать примерную цену
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </motion.button>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <span className="text-gray-600 text-xs tracking-widest uppercase">листайте</span>
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-gray-600"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </div>
  );
}
