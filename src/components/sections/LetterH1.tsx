import { Letters } from "@/hooks/use-letters";

/**
 * Headline for Kishan & Nidhi (Shona).
 * Rendered with sparkling gold typography and Gujarati script subtitle.
 */
export function LetterH1() {
  return (
    <div className="mt-4 text-center">
      <p className="font-serif text-xs sm:text-sm tracking-[0.3em] uppercase text-gold/80 mb-2 font-medium">
        ॥ શ્રી ગણેશાય નમઃ ॥
      </p>

      <h1
        className="font-display text-5xl leading-none gold-text sm:text-7xl md:text-8xl tracking-tight"
        style={{ opacity: 1 }}
      >
        <Letters text="Kishan" />
        <span className="mx-2 sm:mx-4 align-middle text-2xl sm:text-4xl text-gold-soft/75 font-serif italic">
          &amp;
        </span>
        <Letters text="Nidhi" />
      </h1>

      <p className="mt-3 font-serif text-base sm:text-lg text-gold-soft/90 italic tracking-wide">
        (Shona · શોના)
      </p>

      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
        <span className="text-xs uppercase tracking-[0.35em] text-gold font-serif">
          Ahmedabad · Gujarat
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
      </div>
    </div>
  );
}
