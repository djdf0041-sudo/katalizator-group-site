import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  total: number;
  current: number;
  onPrev: () => void;
  onNext: () => void;
  onDot: (i: number) => void;
  labels: string[];
}

export default function SlideNav({ total, current, onPrev, onNext, onDot, labels }: Props) {
  return (
    <>
      {/* Left arrow */}
      <motion.button
        onClick={onPrev}
        disabled={current === 0}
        initial={{ opacity: 0 }}
        animate={{ opacity: current === 0 ? 0.2 : 1 }}
        whileHover={{ scale: current === 0 ? 1 : 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full border border-white/10 bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 disabled:cursor-not-allowed"
        style={{ boxShadow: "0 0 20px rgba(0,0,0,0.5)" }}
      >
        <ChevronLeft className="w-5 h-5" />
      </motion.button>

      {/* Right arrow */}
      <motion.button
        onClick={onNext}
        disabled={current === total - 1}
        initial={{ opacity: 0 }}
        animate={{ opacity: current === total - 1 ? 0.2 : 1 }}
        whileHover={{ scale: current === total - 1 ? 1 : 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full border border-white/10 bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 disabled:cursor-not-allowed"
        style={{ boxShadow: "0 0 20px rgba(0,0,0,0.5)" }}
      >
        <ChevronRight className="w-5 h-5" />
      </motion.button>

      {/* Progress dots — bottom center */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => onDot(i)}
            title={labels[i]}
            className="relative flex items-center justify-center cursor-pointer"
          >
            <motion.div
              animate={{
                width: i === current ? 24 : 6,
                backgroundColor: i === current ? "#f5c518" : "rgba(255,255,255,0.25)",
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="h-1.5 rounded-full"
            />
          </button>
        ))}
      </div>

      {/* Slide label — top right */}
      <motion.div
        key={current}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed top-5 right-5 z-50 flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2"
      >
        <span className="text-yellow-400 text-xs font-mono">
          {String(current + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
        <span className="text-gray-500 text-xs">—</span>
        <span className="text-gray-300 text-xs">{labels[current]}</span>
      </motion.div>
    </>
  );
}
