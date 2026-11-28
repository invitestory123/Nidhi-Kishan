import { useEffect, useState, useCallback } from "react";
import { Flower2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Petal {
  id: number;
  x: number; // percentage (0-100)
  size: number; // px
  duration: number; // seconds
  delay: number; // seconds
  color: string;
  type: "rose" | "marigold" | "jasmine" | "gold";
  rotation: number;
}

export function PushpaVarsha() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [active, setActive] = useState(false);

  const triggerShower = useCallback((count = 45) => {
    const colors = [
      { color: "#e11d48", type: "rose" as const }, // Deep rose
      { color: "#f43f5e", type: "rose" as const }, // Pink rose
      { color: "#ea580c", type: "marigold" as const }, // Orange marigold
      { color: "#f59e0b", type: "marigold" as const }, // Golden marigold
      { color: "#fef08a", type: "jasmine" as const }, // Cream jasmine
      { color: "#fbbf24", type: "gold" as const }, // Shimmering gold
    ];

    const newPetals: Petal[] = Array.from({ length: count }, (_, i) => {
      const c = colors[i % colors.length] ?? colors[0]!;
      return {
        id: Date.now() + i,
        x: Math.random() * 96 + 2,
        size: c.type === "jasmine" ? Math.random() * 8 + 8 : Math.random() * 16 + 14,
        duration: Math.random() * 3 + 3.5,
        delay: Math.random() * 1.5,
        color: c.color,
        type: c.type,
        rotation: Math.random() * 360,
      };
    });

    setPetals((prev) => [...prev, ...newPetals]);
    setActive(true);

    // Clean up after animation
    window.setTimeout(() => {
      setPetals((prev) => prev.filter((p) => !newPetals.some((np) => np.id === p.id)));
      if (petals.length <= count) {
        setActive(false);
      }
    }, 6000);
  }, [petals.length]);

  // Initial gentle blessing shower on load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      triggerShower(25);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Floating Action Button for Guest Interaction */}
      <button
        type="button"
        onClick={() => triggerShower(40)}
        aria-label="Shower flowers and blessings"
        className={cn(
          "fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-gold/40 shadow-xl",
          "bg-gradient-to-r from-[#8f283c] to-[#b33951] px-4 py-2.5 text-xs font-serif text-white",
          "transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(225,29,72,0.5)] active:scale-95",
        )}
      >
        <Flower2 className="h-4 w-4 animate-spin text-gold-soft [animation-duration:8s]" />
        <span className="font-medium tracking-wider">પુષ્પવૃષ્ટિ · Shower Blessings</span>
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
      </button>

      {/* Render Falling Petals */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute top-[-40px]"
            style={{
              left: `${petal.x}%`,
              animation: `petalFall ${petal.duration}s ease-in forwards`,
              animationDelay: `${petal.delay}s`,
            }}
          >
            {petal.type === "rose" ? (
              <div
                style={{
                  width: `${petal.size}px`,
                  height: `${petal.size * 1.3}px`,
                  backgroundColor: petal.color,
                  borderRadius: "50% 50% 50% 0",
                  transform: `rotate(${petal.rotation}deg)`,
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  opacity: 0.9,
                }}
              />
            ) : petal.type === "marigold" ? (
              <div
                style={{
                  width: `${petal.size}px`,
                  height: `${petal.size}px`,
                  backgroundColor: petal.color,
                  borderRadius: "50%",
                  transform: `rotate(${petal.rotation}deg)`,
                  boxShadow: "0 2px 4px rgba(234, 88, 12, 0.4)",
                  opacity: 0.92,
                }}
              />
            ) : petal.type === "jasmine" ? (
              <div
                style={{
                  width: `${petal.size * 1.5}px`,
                  height: `${petal.size}px`,
                  backgroundColor: "#fffdf0",
                  border: "1px solid #fef08a",
                  borderRadius: "40% 60% 60% 40%",
                  transform: `rotate(${petal.rotation}deg)`,
                  opacity: 0.95,
                }}
              />
            ) : (
              <div
                style={{
                  width: `${petal.size * 0.7}px`,
                  height: `${petal.size * 0.7}px`,
                  backgroundColor: "#ffd700",
                  borderRadius: "50%",
                  boxShadow: "0 0 10px #ffd700",
                  opacity: 0.85,
                }}
              />
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes petalFall {
          0% {
            transform: translateY(0) rotate(0deg) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(105vh) rotate(540deg) translateX(45px);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
