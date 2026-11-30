import { useState } from "react";
import { Sparkles, Calendar, Clock, MapPin, ChevronLeft, ChevronRight, Share2, Compass } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface AestheticEventItem {
  id: string;
  dayLabel: string;
  title: string;
  theme: string;
  date: string;
  time: string;
  venueName: string;
  venueAddress: string;
  mapLink: string;
  imageSrc: string;
  galleryImages?: { src: string; caption: string; tag: string }[];
  description: string;
  highlights: string[];
}

const EVENTS: AestheticEventItem[] = [
  {
    id: "sangeet-sandhya",
    dayLabel: "Day 1 · Sangeet Celebration",
    title: "Sangeet Sandhya",
    theme: "Music • Dance • Togetherness",
    date: "Wednesday, 9th December 2026",
    time: "6:30 PM onwards · Dinner: 7:00 PM – 9:00 PM",
    venueName: "Sarkhej Party Plot",
    venueAddress: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
    mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
    imageSrc: "/events/sangeet.jpg",
    description:
      "A magical evening filled with sparkling music, choreographed dance performances, laughter, and heartwarming celebrations as both families unite.",
    highlights: [
      "Musical Performances & Dances",
      "Dinner Service: 7:00 PM – 9:00 PM",
      "Arrive early to celebrate every moment 🥳",
    ],
  },
  {
    id: "sacred-rituals-haldi",
    dayLabel: "Day 2 · Vedic Rituals & Haldi",
    title: "Sacred Rituals & Haldi",
    theme: "Purity • Chants • Floral Radiance",
    date: "Thursday, 10th December 2026",
    time: "7:30 AM onwards · Haldi at 2:00 PM",
    venueName: "Sarkhej Party Plot",
    venueAddress: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
    mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
    imageSrc: "/events/rituals.jpg",
    galleryImages: [
      {
        src: "/events/rituals.jpg",
        caption: "Rangon Me Ranga Hua Pyaar",
        tag: "Haldi Celebration",
      },
      {
        src: "/events/rituals_decor.jpg",
        caption: "Sacred Mandap & Floral Decor",
        tag: "Mandap Muhurat",
      },
    ],
    description:
      "Sacred morning Vedic rituals invoking Lord Ganesha, followed by the joyful Haldi ceremony filled with auspicious turmeric, yellow blooms, and endless love.",
    highlights: [
      "Ganesh Sthapana & Mandap Muhurat (7:30 AM)",
      "Grah Shanti & Traditional Lunch (11:00 AM)",
      "Vibrant Haldi Ceremony (2:00 PM)",
    ],
  },
  {
    id: "wedding-hast-melap",
    dayLabel: "Day 3 · The Auspicious Wedding Day",
    title: "The Wedding Day – Hast Melap",
    theme: "Sacred Fire • Seven Vows • Eternal Union",
    date: "Friday, 11th December 2026",
    time: "1:00 PM onwards · Hast Melap at 5:00 PM",
    venueName: "Saptapadi Party Plot",
    venueAddress: "Opposite Sudarshan Homes, Behind Shri Bhagwat Vidyapith, Sola, Ahmedabad – 380060",
    mapLink: "https://maps.app.goo.gl/mDkeifmT9MkqJYKe6?g_st=iw",
    imageSrc: "/events/wedding.jpg",
    description:
      "Two souls taking eternal vows before the sacred fire. Witness the grand Var Prasthan procession, the holy Hast Melap, and celebrate with the royal wedding dinner.",
    highlights: [
      "Var Prasthan Procession (1:00 PM)",
      "Sacred Hast Melap Ceremony (5:00 PM)",
      "Dinner & Sacred Wedding Feast (7:00 PM)",
    ],
  },
];

export function KankotriCards() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [galleryIndices, setGalleryIndices] = useState<Record<string, number>>({});
  const currentEvent = EVENTS[activeIdx] ?? EVENTS[0]!;

  const hasMultipleImages = Boolean(currentEvent.galleryImages && currentEvent.galleryImages.length > 1);
  const activeGalleryIdx = galleryIndices[currentEvent.id] ?? 0;
  const currentImage = hasMultipleImages
    ? currentEvent.galleryImages![activeGalleryIdx]?.src ?? currentEvent.imageSrc
    : currentEvent.imageSrc;
  const currentCaption = hasMultipleImages
    ? currentEvent.galleryImages![activeGalleryIdx]?.caption ?? currentEvent.theme
    : currentEvent.theme;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : EVENTS.length - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev < EVENTS.length - 1 ? prev + 1 : 0));
  };

  const handleShare = async () => {
    const text = `${currentEvent.title} — Kishan & Nidhi Wedding\nDate: ${currentEvent.date}\nTime: ${currentEvent.time}\nVenue: ${currentEvent.venueAddress}\nLocation: ${currentEvent.mapLink}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${currentEvent.title} — Kishan & Nidhi`,
          text,
          url: window.location.href,
        });
      } catch {
        // user dismissed
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert("Event details copied to clipboard!");
    }
  };

  return (
    <section data-section="kankotri" className="relative px-6 py-28 overflow-hidden bg-gradient-to-b from-[#091a13] via-[#0d221a] to-[#0a1b14]">
      {/* Background radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.86_0.13_86/0.07),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-gold-soft font-serif">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Wedding Celebrations Showcase</span>
              <Sparkles className="h-3.5 w-3.5 text-gold" />
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-gold-soft">
              Moments of Joy &amp; Devotion
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-serif text-sm text-foreground/75">
              Swipe through our curated wedding events, designed with love and elegance for every cherished occasion.
            </p>
          </Reveal>
        </div>

        {/* Day Selector Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {EVENTS.map((evt, idx) => (
            <button
              key={evt.id}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-serif transition-all duration-300",
                activeIdx === idx
                  ? "bg-gradient-to-r from-[#c59b48] to-[#e5c97f] text-[#0d211a] font-bold shadow-lg scale-105"
                  : "border border-gold/30 bg-black/40 text-gold-soft/80 hover:border-gold/60 hover:text-gold",
              )}
            >
              {evt.title}
            </button>
          ))}
        </div>

        {/* The Aesthetic Event Showcase Card */}
        <div className="mt-10 relative">
          <div className="relative mx-auto max-w-4xl rounded-[2.5rem] border-2 border-gold/60 bg-gradient-to-br from-[#122e23] via-[#0d211a] to-[#07130e] p-4 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.7)] backdrop-blur-md">
            {/* Inner Border Frame */}
            <div className="rounded-[2rem] border border-gold/30 bg-[#091913]/90 p-5 sm:p-8 text-foreground shadow-inner">
              <div className="grid gap-8 md:grid-cols-12 items-center">
                {/* Left Column: Event Aesthetic Poster */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div
                    onClick={() => {
                      if (hasMultipleImages) {
                        setGalleryIndices((prev) => ({
                          ...prev,
                          [currentEvent.id]:
                            ((prev[currentEvent.id] ?? 0) + 1) % currentEvent.galleryImages!.length,
                        }));
                      }
                    }}
                    className={cn(
                      "relative w-full aspect-square overflow-hidden rounded-2xl border-2 border-gold/50 shadow-2xl bg-black/40 group",
                      hasMultipleImages && "cursor-pointer",
                    )}
                  >
                    <img
                      key={currentImage}
                      src={currentImage}
                      alt={currentEvent.title}
                      className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                    {hasMultipleImages && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-full border border-gold/50 bg-black/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-serif text-amber-200 shadow-md">
                        <span>
                          {activeGalleryIdx + 1} / {currentEvent.galleryImages!.length}
                        </span>
                        <span className="text-[9px] text-gold/75">· Tap to switch</span>
                      </div>
                    )}

                    <div className="absolute bottom-3 inset-x-3 text-center">
                      <span className="inline-block rounded-full border border-gold/40 bg-black/80 backdrop-blur-sm px-3 py-1 text-[11px] font-serif uppercase tracking-widest text-gold-soft shadow">
                        {currentCaption}
                      </span>
                    </div>
                  </div>

                  {hasMultipleImages && (
                    <div className="mt-2.5 flex items-center justify-center gap-2">
                      {currentEvent.galleryImages!.map((g, gIdx) => (
                        <button
                          key={g.src}
                          type="button"
                          onClick={() =>
                            setGalleryIndices((prev) => ({ ...prev, [currentEvent.id]: gIdx }))
                          }
                          className={cn(
                            "rounded-full px-3 py-1 text-[11px] font-serif transition-all duration-300",
                            activeGalleryIdx === gIdx
                              ? "border border-gold bg-gradient-to-r from-[#c59b48] to-[#e5c97f] text-[#0d211a] font-bold shadow-md scale-105"
                              : "border border-gold/30 bg-black/40 text-gold-soft/80 hover:border-gold/60",
                          )}
                        >
                          {g.tag}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="mt-2 text-[11px] font-serif uppercase tracking-[0.2em] text-gold/70">
                    {currentEvent.dayLabel}
                  </span>
                </div>

                {/* Right Column: Event Details & Highlights */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-gold/15 pb-3">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-gold/80 font-serif">
                          {currentEvent.dayLabel}
                        </span>
                        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-gold-soft">
                          {currentEvent.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-serif text-gold font-semibold">
                        {activeIdx + 1} of {EVENTS.length}
                      </span>
                    </div>

                    <p className="mt-3 font-serif text-sm sm:text-base text-foreground/85 leading-relaxed">
                      {currentEvent.description}
                    </p>
                  </div>

                  {/* Highlights Box */}
                  <div className="rounded-xl border border-gold/20 bg-black/30 p-4 space-y-2">
                    <p className="text-[11px] font-serif uppercase tracking-widest text-gold/90 font-bold flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-gold" />
                      <span>Event Highlights &amp; Notes</span>
                    </p>
                    <ul className="space-y-1.5 text-xs font-serif text-gold-soft/90">
                      {currentEvent.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="text-gold mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Date, Time & Venue */}
                  <div className="grid gap-3 sm:grid-cols-2 text-xs font-serif border-t border-gold/15 pt-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-gold-soft font-semibold">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        <span>{currentEvent.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gold/80">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        <span>{currentEvent.time}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-start gap-1.5 text-gold-soft">
                        <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-gold">{currentEvent.venueName}</p>
                          <p className="text-[11px] text-foreground/70 leading-tight">
                            {currentEvent.venueAddress}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={currentEvent.mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-xl border border-gold/40 bg-gold/15 hover:bg-gold/25 px-4 py-2 text-xs font-serif text-gold-soft transition-colors"
                    >
                      <Compass className="h-3.5 w-3.5 text-gold" />
                      <span>Google Maps Directions</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="flex items-center gap-1.5 rounded-xl border border-gold/20 bg-black/20 hover:bg-black/40 px-3.5 py-2 text-xs font-serif text-foreground/80 transition-colors"
                    >
                      <Share2 className="h-3.5 w-3.5 text-gold" />
                      <span>Share Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel navigation buttons */}
            <div className="mt-4 flex items-center justify-between px-2 text-xs font-serif">
              <button
                type="button"
                onClick={handlePrev}
                className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/40 px-4 py-1.5 text-gold-soft hover:border-gold hover:text-gold transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous Event</span>
              </button>

              <div className="flex items-center gap-1.5">
                {EVENTS.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setActiveIdx(dotIdx)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      activeIdx === dotIdx ? "w-6 bg-gold" : "w-2 bg-gold/30 hover:bg-gold/50",
                    )}
                    aria-label={`Jump to event ${dotIdx + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/40 px-4 py-1.5 text-gold-soft hover:border-gold hover:text-gold transition-colors"
              >
                <span>Next Event</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
