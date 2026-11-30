import { useState } from "react";
import { CalendarPlus, MapPin, Clock, Sparkles, Music2, Flame, Heart, ChevronDown } from "lucide-react";
import { WEDDING_DATA, type WeddingEvent } from "@/data/weddingData";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { cn } from "@/lib/utils";

function buildGoogleCalendarUrl(e: WeddingEvent) {
  const cleanStart = e.isoStart.replace(/[-:]/g, "").replace(/\+0530/, "");
  const cleanEnd = e.isoEnd.replace(/[-:]/g, "").replace(/\+0530/, "");
  const details = encodeURIComponent(
    `${e.title}\n\nKishan & Nidhi (Krish & Shona) Wedding Celebrations\n\nVenue: ${e.venueDetail}\n\nGoogle Maps: ${e.mapLink}`,
  );
  const location = encodeURIComponent(e.venueDetail);
  const text = encodeURIComponent(`Kishan & Nidhi Wedding — ${e.title}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${cleanStart}/${cleanEnd}&details=${details}&location=${location}`;
}

function buildIcsContent(e: WeddingEvent) {
  const cleanStart = e.isoStart.replace(/[-:]/g, "").replace(/\+0530/, "");
  const cleanEnd = e.isoEnd.replace(/[-:]/g, "").replace(/\+0530/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kishan and Nidhi//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.id}-2026@kishan-nidhi-wedding.in`,
    `DTSTAMP:${cleanStart}`,
    `DTSTART:${cleanStart}`,
    `DTEND:${cleanEnd}`,
    `SUMMARY:Kishan & Nidhi Wedding — ${e.title}`,
    `LOCATION:${e.venueDetail}`,
    `DESCRIPTION:${e.title} - Kishan & Nidhi (Krish & Shona) Wedding Celebrations`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export function Celebrations() {
  const [expandedId, setExpandedId] = useState<string>("sangeet");

  return (
    <section data-section="celebrations" className="relative px-6 py-28 overflow-hidden bg-[#0c2017]">
      <div className="relative mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Wedding Itinerary & Functions"
          title="Celebrations Schedule"
          className="mx-auto max-w-2xl text-center"
        />

        <p className="mx-auto mt-4 max-w-xl text-center font-serif text-sm text-gold-soft/80">
          We invite you and your family to grace every ceremony with your loving presence,
          blessings, and joyous celebration across three auspicious days.
        </p>

        {/* Celebrations Cards */}
        <div className="mt-16 space-y-8">
          {WEDDING_DATA.events.map((evt, idx) => (
            <Reveal key={evt.id} delay={idx * 150}>
              <EventItineraryCard
                event={evt}
                isExpanded={expandedId === evt.id}
                onToggle={() => setExpandedId(expandedId === evt.id ? "" : evt.id)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventItineraryCard({
  event,
  isExpanded,
  onToggle,
}: {
  event: WeddingEvent;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isGrandWedding = event.id === "wedding";

  return (
    <div
      className={cn(
        "relative rounded-3xl transition-all duration-300 overflow-hidden",
        isGrandWedding
          ? "border-2 border-gold/70 bg-gradient-to-br from-[#16382c] via-[#102920] to-[#0c1f18] shadow-[0_20px_50px_rgba(212,175,55,0.18)]"
          : "border border-gold/30 bg-gradient-to-br from-[#122e23] via-[#0d221a] to-[#091711] shadow-lg",
      )}
    >
      {/* Top Banner with Day & Title */}
      <div
        onClick={onToggle}
        className="cursor-pointer p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gold/15"
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "grid h-12 w-12 shrink-0 place-items-center rounded-2xl border text-xl shadow-md",
              isGrandWedding
                ? "border-gold bg-gradient-to-br from-[#c59b48] to-[#e5c97f] text-[#0d211a]"
                : "border-gold/40 bg-gold/10 text-gold",
            )}
          >
            {event.id === "sangeet" ? (
              <Music2 className="h-6 w-6" />
            ) : event.id === "rituals" ? (
              <Flame className="h-6 w-6" />
            ) : (
              <Heart className="h-6 w-6" />
            )}
          </div>

          <div>
            <span className="text-[11px] font-serif uppercase tracking-[0.25em] text-gold/80 block">
              {event.dayTitle}
            </span>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-gold-soft">
              {event.title}
            </h3>
            {event.gujaratiTitle && (
              <p className="font-serif text-sm text-gold/90 font-medium">{event.gujaratiTitle}</p>
            )}
          </div>
        </div>

        {/* Date & Time pill */}
        <div className="flex items-center gap-4 self-end md:self-center">
          <div className="text-right">
            <p className="font-serif text-sm font-semibold text-gold-soft">{event.shortDate}</p>
            <p className="text-xs text-gold/70 flex items-center justify-end gap-1 font-serif">
              <Clock className="h-3 w-3" />
              <span>{event.time}</span>
            </p>
          </div>
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-full border border-gold/30 text-gold-soft hover:bg-gold/10 transition-colors"
          >
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-300", isExpanded && "rotate-180")}
            />
          </button>
        </div>
      </div>

      {/* Expanded Details Body */}
      {isExpanded && (
        <div className="p-6 sm:p-8 space-y-6 bg-black/20">
          {/* Special Celebration Note if present (e.g. Sangeet pause & arrive early) */}
          {event.specialNote && (
            <div className="rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/15 via-gold/10 to-amber-900/20 p-5 shadow-inner">
              <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-amber-300 font-bold mb-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Celebration Note</span>
              </div>
              <p className="font-serif text-sm sm:text-base text-gold-soft leading-relaxed whitespace-pre-line">
                {event.specialNote}
              </p>
            </div>
          )}

          {/* Poetic verse / highlight */}
          {event.shlokaOrPoetry && (
            <div className="rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/10 via-transparent to-gold/10 p-5 text-center">
              <p className="font-serif text-base sm:text-lg text-gold-soft font-semibold italic">
                {event.shlokaOrPoetry.sanskritOrGujarati}
              </p>
              <p className="mt-2 text-xs font-serif text-foreground/70 max-w-xl mx-auto">
                {event.shlokaOrPoetry.translation}
              </p>
            </div>
          )}

          {/* Sub-events timeline (Rituals, Haldi, Wedding Day) */}
          {event.subEvents && (
            <div className="space-y-3">
              <p className="text-xs font-serif uppercase tracking-widest text-gold/80">
                Auspicious Sequence &amp; Timings:
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {event.subEvents.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl border border-gold/15 bg-black/30 p-4 transition-all hover:border-gold/40"
                  >
                    <div className="flex items-center justify-between border-b border-gold/10 pb-2">
                      <span className="font-display text-base font-bold text-gold-soft">
                        {sub.name}
                      </span>
                      <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold font-serif">
                        {sub.time}
                      </span>
                    </div>
                    {sub.note && (
                      <p className="mt-2 text-xs text-foreground/75 font-serif leading-relaxed">
                        {sub.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Venue & Dress Code */}
          <div className="grid gap-4 sm:grid-cols-2 border-t border-gold/15 pt-5 text-sm font-serif">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gold/80 font-bold">Venue:</p>
                <p className="font-semibold text-gold-soft mt-0.5">{event.venueName}</p>
                <p className="text-xs text-foreground/75 mt-0.5 leading-relaxed">
                  {event.venueDetail}
                </p>
              </div>
            </div>

            {event.dressCode && (
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold/80 font-bold">
                    Suggested Attire:
                  </p>
                  <p className="text-xs text-foreground/80 mt-1">{event.dressCode}</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons: Add to Calendar & Map */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href={buildGoogleCalendarUrl(event)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-gold/20 hover:bg-gold/30 border border-gold/40 px-4 py-2 text-xs font-serif text-gold-soft transition-all"
            >
              <CalendarPlus className="h-4 w-4 text-gold" />
              <span>Add to Google Calendar</span>
            </a>

            <a
              href={buildIcsContent(event)}
              download={`${event.id}-kishan-nidhi-wedding.ics`}
              className="flex items-center gap-2 rounded-xl border border-gold/25 bg-black/20 hover:bg-black/40 px-4 py-2 text-xs font-serif text-foreground/80 transition-all"
            >
              <CalendarPlus className="h-4 w-4 text-gold/70" />
              <span>Download iCal (.ics)</span>
            </a>

            <a
              href={event.mapLink}
              target="_blank"
              rel="noreferrer"
              className="ml-auto flex items-center gap-1.5 text-xs font-serif text-gold-soft hover:text-gold transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>View Venue on Maps ↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
