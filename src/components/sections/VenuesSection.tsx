import { useEffect, useState } from "react";
import { MapPin, Navigation, Download, ExternalLink, Sparkles, Crown } from "lucide-react";
import { WEDDING_DATA, type VenueInfo } from "@/data/weddingData";
import { generateQrDataUrl, downloadBrandedQrCard } from "@/lib/qr";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { cn } from "@/lib/utils";

export function VenuesSection() {
  return (
    <section data-section="venues" className="relative px-6 py-28 overflow-hidden bg-gradient-to-b from-[#0d211a] via-[#091712] to-[#0d211a]">
      {/* Decorative background aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.86_0.12_84/0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Venues & Directions"
          title="The Sacred Grounds of Our Celebration"
          className="mx-auto max-w-2xl text-center"
        />

        <p className="mx-auto mt-4 max-w-xl text-center font-serif text-sm text-gold-soft/80">
          Find easy navigation and downloadable digital location passes for all wedding festivities.
          Scan with your phone or tap the links below for live driving directions.
        </p>

        {/* Venues Grid */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Sarkhej Party Plot - SANGEET & VEDIC RITUALS VENUE */}
          <VenueCard
            venue={WEDDING_DATA.venues.find((v) => v.id === "sarkhej")!}
            isFeatured={false}
          />

          {/* Saptapadi Party Plot - WEDDING DAY VENUE */}
          <VenueCard
            venue={WEDDING_DATA.venues.find((v) => v.id === "saptapadi")!}
            isFeatured={true}
          />
        </div>
      </div>
    </section>
  );
}

function VenueCard({ venue, isFeatured }: { venue: VenueInfo; isFeatured: boolean }) {
  const [qrUrl, setQrUrl] = useState<string>("");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    void generateQrDataUrl(venue.googleMapUrl).then(setQrUrl);
  }, [venue.googleMapUrl]);

  const handleDownloadQr = async () => {
    setDownloading(true);
    try {
      await downloadBrandedQrCard({
        venueTitle: venue.title,
        venueName: venue.venueNameDisplay,
        addressLines: venue.addressLines,
        googleMapsUrl: venue.googleMapUrl,
        filename: `${venue.id}-venue-qr-pass.png`,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Reveal>
      <div
        className={cn(
          "relative h-full flex flex-col justify-between rounded-3xl p-6 sm:p-8 backdrop-blur-md transition-all duration-300",
          isFeatured
            ? "border-2 border-gold/70 bg-gradient-to-b from-[#18392d]/90 to-[#10271f]/95 shadow-[0_20px_50px_rgba(212,175,55,0.18)] ring-1 ring-gold/30"
            : "border border-gold/40 bg-gradient-to-b from-[#132d23]/80 to-[#0c1c16]/90 shadow-xl",
        )}
      >
        {/* Featured Badge */}
        {isFeatured ? (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-gold/80 bg-gradient-to-r from-[#c59b48] via-[#e5c97f] to-[#c59b48] px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0e241c] shadow-md">
            <Crown className="h-3.5 w-3.5" />
            <span>Grand Wedding Day Venue</span>
            <Sparkles className="h-3 w-3" />
          </div>
        ) : (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-gold/50 bg-[#0d261c] px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-soft shadow-md">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Sangeet &amp; Rituals Venue</span>
          </div>
        )}

        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mt-2">
            <div>
              <span className="text-[11px] font-serif uppercase tracking-[0.25em] text-gold/80">
                {venue.subtitle}
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-gold-soft">
                {venue.venueNameDisplay}
              </h3>
            </div>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          {/* Address lines */}
          <div className="mt-5 rounded-2xl border border-gold/20 bg-black/25 p-4 text-sm leading-relaxed text-foreground/90 font-serif">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold/80 mb-1.5">
              Location &amp; Address:
            </p>
            {venue.addressLines.map((line, idx) => (
              <p key={idx} className="text-foreground/90 font-medium">
                {line}
              </p>
            ))}
          </div>

          {/* Events taking place here */}
          <div className="mt-5">
            <p className="text-[11px] font-serif uppercase tracking-widest text-gold/70">
              Functions at this venue:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {venue.eventsHeld.map((event, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs text-gold-soft font-serif"
                >
                  {event}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* QR Code and Actions Area */}
        <div className="mt-8 border-t border-gold/20 pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* QR Card Preview */}
            <div className="relative group shrink-0">
              <div className="relative rounded-2xl border-2 border-gold/40 bg-white p-2.5 shadow-lg">
                {qrUrl ? (
                  <img
                    src={qrUrl}
                    alt={`Google Maps QR Code for ${venue.venueNameDisplay}`}
                    className="h-32 w-32 object-contain"
                  />
                ) : (
                  <div className="h-32 w-32 grid place-items-center text-xs text-muted-foreground">
                    Generating QR...
                  </div>
                )}
              </div>
              <span className="block text-center mt-1.5 text-[10px] text-gold/70 font-serif">
                Scan for Map
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex-1 w-full space-y-3">
              <a
                href={venue.googleMapUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "flex items-center justify-center gap-2 w-full rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md",
                  isFeatured
                    ? "bg-gradient-to-r from-[#c59b48] via-[#e5c97f] to-[#c59b48] text-[#0e241c] hover:brightness-105"
                    : "bg-gold/20 hover:bg-gold/30 text-gold-soft border border-gold/40",
                )}
              >
                <Navigation className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>

              <button
                type="button"
                onClick={handleDownloadQr}
                disabled={downloading}
                className="flex items-center justify-center gap-2 w-full rounded-xl border border-gold/35 bg-black/30 py-2.5 px-4 text-xs font-serif text-gold-soft transition-colors hover:bg-gold/15 hover:border-gold"
              >
                <Download className="h-3.5 w-3.5 text-gold" />
                <span>{downloading ? "Preparing QR..." : "Download QR Code (PNG)"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
