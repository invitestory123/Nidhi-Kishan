import { Letters } from "@/hooks/use-letters";

/**
 * Headline for Kishan & Nidhi.
 * Rendered with sparkling gold royal typography and elegant script nicknames.
 */
export function LetterH1() {
  return (
    <div className="mt-4 text-center">
      <div className="mb-3 inline-block">
        <p className="font-serif text-xs sm:text-sm tracking-[0.3em] uppercase text-[#fff2cc] font-semibold rounded-full bg-black/55 backdrop-blur-md px-5 py-1.5 border border-gold/50 shadow-[0_4px_16px_rgba(0,0,0,0.6)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          With the Divine Grace of the Almighty &amp; Our Families
        </p>
      </div>

      <h1
        className="font-display font-fancy text-5xl leading-none gold-text sm:text-7xl md:text-8xl tracking-tight"
        style={{ opacity: 1 }}
      >
        <Letters text="Kishan" />
        <span className="mx-2 sm:mx-4 align-middle text-2xl sm:text-4xl text-gold-soft/75 font-serif italic">
          &amp;
        </span>
        <Letters text="Nidhi" />
      </h1>

      <p className="mt-3 font-script text-3xl sm:text-4xl text-amber-200/90 tracking-wide drop-shadow-sm">
        (Krish) <span className="font-serif text-lg text-gold-soft/60 mx-1.5 italic">&amp;</span> (Shona)
      </p>

      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
        <span className="text-xs uppercase tracking-[0.35em] text-gold font-serif">
          Ahmedabad · Gujarat · India 🇮🇳
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
      </div>
    </div>
  );
}
