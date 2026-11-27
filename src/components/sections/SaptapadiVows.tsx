import { useState } from "react";
import { Flame, Sparkles, HeartHandshake, CheckCircle2 } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SaptapadiVows() {
  const [selectedStep, setSelectedStep] = useState(1);
  const vow = WEDDING_DATA.saptapadiVows.find((v) => v.step === selectedStep)!;

  return (
    <section data-section="saptapadi-vows" className="relative px-6 py-28 overflow-hidden bg-gradient-to-b from-[#0a1b15] via-[#0d261e] to-[#0a1b15]">
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-serif uppercase tracking-widest text-gold-soft">
              <Flame className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
              <span>સપ્તપદી સંકલ્પ · The Seven Sacred Vows</span>
              <Flame className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-gold-soft">
              Walking Hand-in-Hand Around the Sacred Fire
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-serif text-sm text-foreground/75 leading-relaxed">
              At the sacred grounds of <strong>Saptapadi Party Plot</strong>, Kishan &amp; Nidhi (Shona)
              will take seven sacred steps around the holy agni, promising lifelong companionship,
              dharma, and love. Tap each step to discover its timeless spiritual essence.
            </p>
          </div>
        </Reveal>

        {/* Steps Selector Bar */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {WEDDING_DATA.saptapadiVows.map((v) => (
            <button
              key={v.step}
              type="button"
              onClick={() => setSelectedStep(v.step)}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2 text-xs font-serif transition-all duration-300",
                selectedStep === v.step
                  ? "bg-gradient-to-r from-[#c59b48] to-[#e5c97f] text-[#0b1c15] font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105"
                  : "border border-gold/30 bg-black/30 text-gold-soft/80 hover:border-gold/70",
              )}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 text-[11px] font-bold">
                {v.step}
              </span>
              <span>ફેરો {v.step}</span>
            </button>
          ))}
        </div>

        {/* Active Vow Card Display */}
        <div className="mt-10">
          <Reveal>
            <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-[#122b22] via-[#0d211a] to-[#081510] p-6 sm:p-10 shadow-2xl">
              {/* Sacred Fire Visual Top Center */}
              <div className="flex justify-center mb-6">
                <div className="relative grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gradient-to-t from-amber-600/30 to-red-600/20 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                  <Flame className="h-8 w-8 text-amber-400 animate-bounce [animation-duration:2s]" />
                  <span className="absolute -bottom-2 text-[10px] font-serif uppercase tracking-widest text-gold-soft/80">
                    Step {selectedStep} / 7
                  </span>
                </div>
              </div>

              {/* Sanskrit Mantra */}
              <div className="text-center">
                <p className="font-serif text-xs uppercase tracking-[0.25em] text-gold/70">
                  ॥ પવિત્ર મંત્ર ॥
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-gold-soft">
                  {vow.sanskrit}
                </h3>
              </div>

              {/* Gujarati Meaning */}
              <div className="mt-6 rounded-2xl border border-gold/25 bg-black/30 p-5 text-center">
                <p className="text-xs uppercase tracking-widest text-gold/80 font-serif mb-1">
                  ગુજરાતી ભાવાર્થ (Gujarati Essence)
                </p>
                <p className="font-serif text-base sm:text-lg text-gold-soft font-semibold leading-relaxed">
                  {vow.gujarati}
                </p>
              </div>

              {/* English Explanation */}
              <div className="mt-5 text-center">
                <p className="font-display text-lg text-foreground/90 font-medium italic">
                  “{vow.english}”
                </p>
                <p className="mt-2 font-serif text-sm text-foreground/70 leading-relaxed max-w-xl mx-auto">
                  {vow.meaning}
                </p>
              </div>

              {/* Step Navigation Footer */}
              <div className="mt-8 border-t border-gold/20 pt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={selectedStep === 1}
                  onClick={() => setSelectedStep((prev) => Math.max(1, prev - 1))}
                  className="rounded-full border border-gold/30 px-4 py-1.5 text-xs font-serif text-gold-soft disabled:opacity-30 hover:bg-gold/10"
                >
                  ← Previous Vow
                </button>

                <div className="flex items-center gap-1.5 text-xs font-serif text-gold/80">
                  <HeartHandshake className="h-4 w-4 text-gold" />
                  <span>સપ્તપદીના પવિત્ર સાત વચનો</span>
                </div>

                <button
                  type="button"
                  disabled={selectedStep === 7}
                  onClick={() => setSelectedStep((prev) => Math.min(7, prev + 1))}
                  className="rounded-full border border-gold/30 px-4 py-1.5 text-xs font-serif text-gold-soft disabled:opacity-30 hover:bg-gold/10"
                >
                  Next Vow →
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
