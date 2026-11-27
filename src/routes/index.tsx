import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { OpeningSequence } from "@/components/OpeningSequence";
import { Reveal } from "@/components/Reveal";
import { ScratchRevealDate } from "@/components/ScratchRevealDate";
import { AudioPlayer } from "@/components/AudioPlayer";
import { PushpaVarsha } from "@/components/sections/PushpaVarsha";
import { CursorFlecks } from "@/components/CursorFlecks";
import { SectionScrubber, type SectionDef } from "@/components/SectionScrubber";
import { Celebrations } from "@/components/sections/Celebrations";
import { CountdownGreeting } from "@/components/sections/CountdownGreeting";
import { DiyaCeremony } from "@/components/sections/DiyaCeremony";
import { FlipCountdown } from "@/components/sections/FlipCountdown";
import { HeroParallax } from "@/components/sections/HeroParallax";
import { LetterH1 } from "@/components/sections/LetterH1";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { KankotriCards } from "@/components/sections/KankotriCards";
import { SaptapadiVows } from "@/components/sections/SaptapadiVows";
import { VenuesSection } from "@/components/sections/VenuesSection";
import { GuestbookBlessings } from "@/components/sections/GuestbookBlessings";
import { WEDDING_DATA } from "@/data/weddingData";
import { ScrollTrigger, useGSAP } from "@/lib/motion";
import { Sparkles, Heart, Crown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kishan & Nidhi (Shona) — Royal Wedding Invitation" },
      {
        name: "description",
        content:
          "Digital Wedding Invitation for Kishan & Nidhi (Shona), 9-10-11 December 2026 in Ahmedabad. Sangeet, Vedic Rituals & Saptapadi Party Plot Wedding.",
      },
      { property: "og:title", content: "Kishan & Nidhi (Shona) — Wedding Invitation" },
      {
        property: "og:description",
        content:
          "You are cordially invited to celebrate the wedding of Kishan & Nidhi (Shona), 9-10-11 December 2026 in Ahmedabad. View functions, venues, directions & blessings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

const WEDDING_DATE = "2026-12-11T17:00:00+05:30";

const SECTIONS: SectionDef[] = [
  { id: "hero", label: "Aarambh" },
  { id: "blessing", label: "Shlokas" },
  { id: "countdown", label: "Muhurat" },
  { id: "kankotri", label: "Kankotri" },
  { id: "saptapadi-vows", label: "Saptapadi" },
  { id: "celebrations", label: "Functions" },
  { id: "diya", label: "Mangal Deep" },
  { id: "venues", label: "Venues & QR" },
  { id: "blessings", label: "Wishes" },
];

function Invitation() {
  const [opened, setOpened] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Tap-to-open sequence */}
      <OpeningSequence onFinish={() => setOpened(true)} />

      {/* Ambient interactive layers */}
      <CursorFlecks />
      <SectionScrubber sections={SECTIONS} />
      <AudioPlayer visible={opened} />
      {opened && <PushpaVarsha />}

      {/* Scroll progress bar */}
      <div
        className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-gold via-amber-300 to-gold transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />

      {/* Hero Section */}
      <section
        data-section="hero"
        className="relative flex min-h-screen items-end justify-center overflow-hidden pb-16"
      >
        <HeroParallax />
        <div className="relative z-10 w-full max-w-4xl px-6 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-gold-soft">
              <Sparkles className="h-3 w-3 text-gold" />
              <span>Together With Their Families</span>
              <Sparkles className="h-3 w-3 text-gold" />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <LetterH1 />
          </Reveal>

          <Reveal delay={300}>
            <ScratchRevealDate />
          </Reveal>

          <Reveal delay={450}>
            <div className="mt-8 text-[0.6rem] uppercase tracking-[0.4em] text-gold-soft/70">
              Scroll to explore celebrations
              <div className="mx-auto mt-3 h-10 w-px shimmer-line" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vedic Shlokas & Family Blessings */}
      <section data-section="blessing" className="relative px-6 py-28 bg-[#091b14]">
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="text-xs font-serif uppercase tracking-[0.3em] text-gold/80 block">
              ॥ મંગલ શ્લોક & આશીર્વાદ ॥
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-gold-soft font-bold">
              Invocations for an Eternal Union
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WEDDING_DATA.spiritualShlokas.slice(0, 2).map((shloka, i) => (
              <Reveal key={i} delay={i * 150}>
                <div className="h-full rounded-2xl border border-gold/30 bg-[#122e23]/80 p-6 shadow-lg backdrop-blur-sm flex flex-col justify-between">
                  <div>
                    <p className="font-serif text-xs uppercase tracking-wider text-gold/80 font-bold mb-2">
                      {shloka.title}
                    </p>
                    <p className="font-serif text-base sm:text-lg text-gold-soft font-semibold leading-relaxed whitespace-pre-line">
                      {shloka.sanskrit}
                    </p>
                    <p className="mt-3 text-xs font-serif text-gold/75 italic">
                      “{shloka.gujarati}”
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-gold/15 text-[11px] font-serif text-foreground/70 leading-relaxed">
                    {shloka.meaning}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="mx-auto mt-10 w-32 gold-rule" />
            <p className="mt-6 text-sm font-serif leading-loose text-foreground/80 max-w-2xl mx-auto">
              With the divine grace of Kuldevi &amp; Lord Ganesha, and with the loving blessings of our
              parents and elders, we cordially invite you to join our hearts and families in joyous celebration.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Countdown Section */}
      <section data-section="countdown" className="relative px-6 py-24 bg-[#0c231a]">
        <SectionHeader
          eyebrow="The Wedding Countdown · મંગલ ઘડી"
          title="Counting Every Breath Until Forever"
          className="mx-auto max-w-2xl text-center"
        />
        <div className="mt-10">
          <CountdownGreeting />
          <Reveal>
            <p className="mb-8 text-center text-[0.65rem] uppercase tracking-[0.45em] text-gold-soft/80 font-serif">
              Auspicious Muhurat Begins In
            </p>
          </Reveal>
          <Reveal delay={150}>
            <FlipCountdown target={WEDDING_DATE} />
          </Reveal>

          <p className="mt-6 text-center text-xs font-serif text-gold/75">
            Sangeet: 9 Dec · Rituals: 10 Dec · Wedding Ceremony: 11 Dec 2026
          </p>
        </div>
      </section>

      {/* Interactive Lagna Kankotri Booklet (Cards from user reference photos) */}
      <KankotriCards />

      {/* Saptapadi - The Seven Sacred Vows */}
      <SaptapadiVows />

      {/* Itinerary & Functions Schedule */}
      <Celebrations />

      {/* Diya Lighting Ceremony */}
      <DiyaCeremony />

      {/* Venues Section with Downloadable QR Codes */}
      <VenuesSection />

      {/* Blessings & Wishes Guestbook */}
      <GuestbookBlessings />

      {/* Royal Wedding Footer */}
      <footer className="relative overflow-hidden border-t border-gold/20 bg-[#06140e] px-6 pb-14 pt-24 text-center">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 mx-auto h-72 max-w-4xl bg-[radial-gradient(ellipse_at_top,oklch(0.88_0.13_86/0.15),transparent_70%)]"
        />

        <p className="relative font-serif text-xs uppercase tracking-[0.45em] text-gold/75">
          ॥ શુભ વિવાહ · સાથે સુખે સદા ॥
        </p>

        <p className="relative mt-5 text-balance font-display text-5xl leading-none gold-text sm:text-7xl">
          Kishan <span className="font-serif italic text-gold-soft/60">&amp;</span> Nidhi
        </p>
        <p className="relative mt-2 font-serif text-lg text-gold-soft/80 italic">
          (Shona)
        </p>

        <p className="relative mx-auto mt-6 max-w-xl font-serif text-sm leading-relaxed text-foreground/75">
          Your loving presence, blessings, and warm wishes are the most precious gift to us as we begin
          our sacred journey of marriage.
        </p>

        <div className="relative mx-auto mt-10 flex max-w-md items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 text-gold">
            <Crown className="h-4 w-4" />
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
        </div>

        <div className="relative mx-auto mt-8 flex max-w-xl flex-col items-center justify-between gap-3 border-t border-gold/15 pt-6 text-xs uppercase tracking-[0.25em] text-gold/70 font-serif sm:flex-row">
          <span>09 · 10 · 11 December 2026</span>
          <span>Ahmedabad, Gujarat</span>
          <span>#KishanWedsNidhi</span>
        </div>
      </footer>
    </main>
  );
}
