import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const REVEAL_THRESHOLD = 0.35;

export function ScratchRevealDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const distance = useRef(0);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);

  const paintCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    if (revealed) return;

    // Royal gold foil gradient
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#916c27");
    gradient.addColorStop(0.25, "#e5c57b");
    gradient.addColorStop(0.5, "#825d1e");
    gradient.addColorStop(0.75, "#edd18c");
    gradient.addColorStop(1, "#916c27");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle filigree lines
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = "#fff8dc";
    for (let x = -rect.height; x < rect.width; x += 12) {
      ctx.fillRect(x, 0, 1, rect.height);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#2a1505";
    ctx.font = "bold 11px 'Marcellus', serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ SCRATCH OR TAP TO REVEAL DATES ✨", rect.width / 2, rect.height / 2 + 4);
  }, [revealed]);

  useEffect(() => {
    paintCover();
    const resize = new ResizeObserver(paintCover);
    if (canvasRef.current) resize.observe(canvasRef.current);
    return () => resize.disconnect();
  }, [paintCover]);

  const reveal = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    setRevealed(true);
    drawing.current = false;
  }, []);

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = canvas.width / rect.width;
    const point = { x: (event.clientX - rect.left) * ratio, y: (event.clientY - rect.top) * ratio };
    const previous = lastPoint.current ?? point;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 36 * ratio;
    ctx.beginPath();
    ctx.moveTo(previous.x, previous.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    distance.current += Math.hypot(point.x - previous.x, point.y - previous.y) / ratio;
    lastPoint.current = point;
    setStarted(true);
    if (distance.current / Math.max(rect.width * 2.8, 1) > REVEAL_THRESHOLD) reveal();
  };

  return (
    <div className="mt-7 flex flex-col items-center">
      <div
        className={`scratch-card relative w-[min(92vw,44rem)] overflow-hidden rounded-[1.75rem] border border-gold/50 shadow-2xl transition-all duration-700 ${
          revealed ? "scratch-card-revealed ring-2 ring-gold/40" : ""
        }`}
      >
        <div className="relative grid min-h-36 place-items-center bg-gradient-to-b from-[#132c22]/90 to-[#0c1c16]/95 px-8 py-8 text-center sm:min-h-44">
          <Sparkles
            className={`absolute left-5 top-5 h-4 w-4 text-gold transition-all duration-700 ${
              revealed ? "rotate-12 scale-125 opacity-100" : "opacity-0"
            }`}
          />
          <div>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold/80 mb-1">
              Save The Auspicious Dates
            </p>
            <p className="font-display text-3xl sm:text-5xl font-bold tracking-[0.08em] text-gold-soft">
              09 · 10 · 11 Dec 2026
            </p>
            <p className="mt-2 text-xs sm:text-sm font-serif tracking-[0.25em] uppercase text-gold/90 font-medium">
              Saptapadi &amp; Prahladnagar · Ahmedabad
            </p>
          </div>
          <Sparkles
            className={`absolute right-5 bottom-5 h-4 w-4 text-gold transition-all duration-700 ${
              revealed ? "rotate-45 scale-125 opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            drawing.current = true;
            scratch(e);
          }}
          onPointerMove={scratch}
          onPointerUp={() => (drawing.current = false)}
          onPointerLeave={() => (drawing.current = false)}
          onClick={reveal}
          className={`absolute inset-0 h-full w-full cursor-pointer touch-none transition-opacity duration-700 ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </div>
  );
}
