import { useRef } from "react";
import SliderEngine, { type SliderRef } from "./components/SliderEngine";
import SlideHero from "./components/slides/SlideHero";
import SlideCalculator from "./components/slides/SlideCalculator";
import SlideHowItWorks from "./components/slides/SlideHowItWorks";
import SlideWhyUs from "./components/slides/SlideWhyUs";
import SlideFAQ from "./components/slides/SlideFAQ";
import SlideContacts from "./components/slides/SlideContacts";

// Shared dark background
function SlideWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full flex flex-col" style={{ background: "#0a0a0a" }}>
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#f5c518 1px, transparent 1px), linear-gradient(90deg, #f5c518 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,197,24,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute top-4 left-5 z-50 flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg border border-yellow-400/30 bg-yellow-400/10 flex items-center justify-center overflow-hidden">
        <img
          src="/logo.png"
          alt="KG"
          className="w-6 h-6 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <span className="text-white/60 text-xs font-bold tracking-widest uppercase">
        Katalizator Group
      </span>
    </div>
  );
}

function InnerSlide({ children }: { children: React.ReactNode }) {
  return (
    <SlideWrapper>
      <TopBar />
      {children}
    </SlideWrapper>
  );
}

export default function App() {
  const sliderRef = useRef<SliderRef>(null);

  const slides = [
    {
      label: "Главная",
      node: (
        <SlideWrapper>
          <SlideHero onNext={() => sliderRef.current?.goTo(1)} />
        </SlideWrapper>
      ),
    },
    {
      label: "Калькулятор",
      node: (
        <InnerSlide>
          <SlideCalculator />
        </InnerSlide>
      ),
    },
    {
      label: "Как работает",
      node: (
        <InnerSlide>
          <SlideHowItWorks />
        </InnerSlide>
      ),
    },
    {
      label: "Почему мы",
      node: (
        <InnerSlide>
          <SlideWhyUs />
        </InnerSlide>
      ),
    },
    {
      label: "FAQ",
      node: (
        <InnerSlide>
          <SlideFAQ />
        </InnerSlide>
      ),
    },
    {
      label: "Контакты",
      node: (
        <InnerSlide>
          <SlideContacts />
        </InnerSlide>
      ),
    },
  ];

  return <SliderEngine ref={sliderRef} slides={slides} />;
}
