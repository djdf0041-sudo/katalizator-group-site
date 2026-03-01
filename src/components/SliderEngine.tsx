import {
  useState,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
  useImperativeHandle,
  type ReactNode,
  type WheelEvent,
  type TouchEvent,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import SlideNav from "./SlideNav";

export interface SliderRef {
  goTo: (idx: number) => void;
}

interface Props {
  slides: { label: string; node: ReactNode }[];
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-100%" : "100%",
    opacity: 0,
    scale: 0.97,
  }),
};

const SliderEngine = forwardRef<SliderRef, Props>(function SliderEngine({ slides }, ref) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const isAnimating = useRef(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const wheelAccum = useRef(0);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (idx: number) => {
      if (isAnimating.current || idx === current) return;
      if (idx < 0 || idx >= slides.length) return;
      setDirection(idx > current ? 1 : -1);
      setCurrent(idx);
      isAnimating.current = true;
      setTimeout(() => {
        isAnimating.current = false;
      }, 650);
    },
    [current, slides.length]
  );

  useImperativeHandle(ref, () => ({ goTo }), [goTo]);

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Keyboard
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  // Wheel
  const handleWheel = useCallback(
    (e: WheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      wheelAccum.current += e.deltaX !== 0 ? e.deltaX : e.deltaY;

      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => {
        wheelAccum.current = 0;
      }, 300);

      if (Math.abs(wheelAccum.current) > 80) {
        if (wheelAccum.current > 0) goNext();
        else goPrev();
        wheelAccum.current = 0;
      }
    },
    [goNext, goPrev]
  );

  // Touch
  const handleTouchStart = useCallback((e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: TouchEvent<HTMLDivElement>) => {
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY);
      if (Math.abs(dx) > 50 && Math.abs(dx) > dy) {
        if (dx > 0) goNext();
        else goPrev();
      }
    },
    [goNext, goPrev]
  );

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={SLIDE_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "tween", duration: 0.55, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {slides[current].node}
        </motion.div>
      </AnimatePresence>

      <SlideNav
        total={slides.length}
        current={current}
        onPrev={goPrev}
        onNext={goNext}
        onDot={goTo}
        labels={slides.map((s) => s.label)}
      />
    </div>
  );
});

export default SliderEngine;
