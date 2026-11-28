import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, BookOpen, Share2 } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface KankotriCardItem {
  id: string;
  badge: string;
  titleGujarati: string;
  titleEnglish: string;
  dateGujarati: string;
  dateEnglish: string;
  timeGujarati: string;
  timeEnglish: string;
  venueDisplay: string;
  poetryLines: string[];
  meaningSummary: string;
  imageSrc: string;
  subTimings?: { label: string; time: string }[];
}

const CARDS: KankotriCardItem[] = [
  {
    id: "card-sangeet",
    badge: "Day 1 · સંગીત સંધ્યા",
    titleGujarati: "સંગીત સંધ્યા & ગરબા નાઇટ",
    titleEnglish: "Sangeet Sandhya – Musical Night",
    dateGujarati: "બુધવાર, ૯ ડિસેમ્બર ૨૦૨૬",
    dateEnglish: "Wednesday, 9th December 2026",
    timeGujarati: "સાંજે ૬:૩૦ કલાકથી",
    timeEnglish: "6:30 PM onwards",
    venueDisplay: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
    imageSrc: "/cards/media_1795799224682_3b1bee25.jpg",
    poetryLines: [
      "“ઝાંઝરને બાંધવા નીચે તો નમે જ -",
      "ભલે ને ના રમે, પણ ગરબો તો ગમે જ.”",
      "આનંદ-કિલ્લોલ અને હસી-મજાકના સથવારે,",
      "સંગીત અને ગરબાના તાલ સાથે આપનું હાર્દિક સ્વાગત છે.",
    ],
    meaningSummary: "An enchanting evening of Garba, Raas, music, and boundless joy as two families unite.",
  },
  {
    id: "card-mandap",
    badge: "Day 2 · મંગલ મુહૂર્ત",
    titleGujarati: "શુભ ગણેશ સ્થાપના & મંડપ મુહૂર્ત",
    titleEnglish: "Ganesh Sthapana & Mandap Muhurat",
    dateGujarati: "ગુરુવાર, ૧૦ ડિસેમ્બર ૨૦૨૬",
    dateEnglish: "Thursday, 10th December 2026",
    timeGujarati: "સવારે ૭:૩૦ થી ૮:૧૫ કલાકે",
    timeEnglish: "Ganesh Sthapana 7:30 AM · Mandap 8:15 AM",
    venueDisplay: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
    imageSrc: "/cards/media_1795799218841_61db83d0.jpg",
    subTimings: [
      { label: "ગણેશ સ્થાપના (Ganesh Sthapana)", time: "૭:૩૦ AM" },
      { label: "મંડપ મુહૂર્ત (Mandap Muhurat)", time: "૮:૧૫ AM" },
    ],
    poetryLines: [
      "“ગણપતિ રાજી થાય, ત્યારે આંગણે ચંદરવો બંધાય...",
      "કુળદેવી રાજી થાય, ત્યારે આંગણે માણેકસ્તંભ રોપાય...",
      "રૂડા અવસરે સ્વજન ભેગા થાય,",
      "ત્યારે જ ખુશીઓનો સરવાળો થાય.”",
    ],
    meaningSummary: "Sanctifying the wedding mandap with prayers to Lord Ganesha for peace, health, and prosperity.",
  },
  {
    id: "card-grahshanti",
    badge: "Day 2 · ગ્રહશાંતિ પૂજન",
    titleGujarati: "ગ્રહ શાંતિ પૂજન & મંગલ ભોજન",
    titleEnglish: "Grah Shanti & Traditional Lunch",
    dateGujarati: "ગુરુવાર, ૧૦ ડિસેમ્બર ૨૦૨૬",
    dateEnglish: "Thursday, 10th December 2026",
    timeGujarati: "સવારે ૧૧:૦૦ કલાકે (ભોજન ૧૨:૩૦)",
    timeEnglish: "Grah Shanti 11:00 AM · Lunch 12:30 PM",
    venueDisplay: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
    imageSrc: "/cards/media_1795799229673_4aa8a843.jpg",
    subTimings: [
      { label: "ગ્રહશાંતિ (Grah Shanti Puja)", time: "૧૧:૦૦ AM" },
      { label: "મંગલ ભોજન (Festive Lunch)", time: "૧૨:૩૦ PM" },
    ],
    poetryLines: [
      "“આંબા - લીલા માંડવિયા બંધાય, ત્યારે સ્વજન સહુ હરખાય...",
      "આંગણિયા રાજી થાય જ્યારે, ગ્રહશાંતિ પૂજન થાય...",
      "નિધિ અને કિશનના મંગલ લગ્ન પ્રસંગે",
      "આપને ઉરના ઉમંગથી પધારવા ભાવભર્યું આમંત્રણ છે.”",
    ],
    meaningSummary: "Navagraha prayers for lifelong divine blessings, followed by a warm traditional lunch feast.",
  },
  {
    id: "card-lagna",
    badge: "Day 3 · શુભ લગ્ન ઉત્સવ",
    titleGujarati: "શુભ લગ્ન & હસ્તમેળાપ",
    titleEnglish: "Hasta Melap & Sacred Wedding Ceremony",
    dateGujarati: "શુક્રવાર, ૧૧ ડિસેમ્બર ૨૦૨૬",
    dateEnglish: "Friday, 11th December 2026",
    timeGujarati: "જાન પ્રસ્થાન ૧:૦૦ PM · હસ્તમેળાપ ૫:૦૦ PM",
    timeEnglish: "Var Prasthan 1:00 PM · Hasta Melap 5:00 PM",
    venueDisplay: "Saptapadi Party Plot, Sola, Ahmedabad",
    imageSrc: "/cards/media_1795799236118_f55a02be.jpg",
    subTimings: [
      { label: "વર પ્રસ્થાન (Var Prasthan)", time: "૧:૦૦ PM" },
      { label: "હસ્તમેળાપ (Hasta Melap)", time: "૫:૦૦ PM" },
    ],
    poetryLines: [
      "“મારે તોરણ્યે વરરાજાને પોંખવાના છે, તમે પધારજો...",
      "પવિત્ર હવનકુંડમાં સાક્ષી બની અગ્નિદેવ,",
      "સપ્તપદીના પવિત્ર સાત ફેરા સાથે અમર બનતા સંબંધ જોવા",
      "વહાલા કિશન અને નિધિ (શોના) ને આશીર્વાદ આપવા પધારજો.”",
    ],
    meaningSummary: "The sacred union of two souls taking seven vows before Agni Dev at the majestic Saptapadi Party Plot.",
  },
  {
    id: "card-aavkaar",
    badge: "Day 3 · આવકાર & મંગલ ભોજન",
    titleGujarati: "આવકાર સમારંભ & પ્રીતિભોજન",
    titleEnglish: "Wedding Reception & Royal Dinner",
    dateGujarati: "શુક્રવાર, ૧૧ ડિસેમ્બર ૨૦૨૬",
    dateEnglish: "Friday, 11th December 2026",
    timeGujarati: "સાંજે ૭:૦૦ કલાકથી",
    timeEnglish: "Dinner 7:00 PM onwards",
    venueDisplay: "Saptapadi Party Plot, Opp. Sudarshan Homes, Behind Bhagwat Vidyapith, Sola",
    imageSrc: "/cards/media_1795799241097_182123dc.jpg",
    poetryLines: [
      "“નવયુગલ કિશન અને નિધિ (શોના) ને આવકારવા",
      "અને એમને આશીર્વાદ - શુભેચ્છાઓ પાઠવવા",
      "આપનું સાદર સ્નેહ-આમંત્રણ છે.",
      "આપની પાવન ઉપસ્થિતિ અમારા આનંદને દ્વિગુણિત કરશે.”",
    ],
    meaningSummary: "A delightful evening reception dinner to celebrate the newlyweds surrounded by family and loved ones.",
  },
];

export function KankotriCards() {
  const [activeIdx, setActiveIdx] = useState(0);
  const card = CARDS[activeIdx] ?? CARDS[0]!;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : CARDS.length - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev < CARDS.length - 1 ? prev + 1 : 0));
  };

  const handleShare = () => {
    if (navigator.share) {
      void navigator.share({
        title: `Kishan & Nidhi (Shona) Wedding - ${card.titleEnglish}`,
        text: `${card.titleGujarati} (${card.dateEnglish}) for Kishan & Nidhi's Wedding. Join us!`,
        url: window.location.href,
      });
    } else {
      void navigator.clipboard.writeText(window.location.href);
      alert("Wedding invitation link copied to clipboard!");
    }
  };

  return (
    <section data-section="kankotri" className="relative px-4 py-28 overflow-hidden bg-[#0a1c15]">
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <span className="flex items-center justify-center gap-2 text-xs font-serif uppercase tracking-[0.3em] text-gold/80">
              <BookOpen className="h-4 w-4" />
              <span>ડિજિટલ કંકોત્રી · Royal Kankotri Cards</span>
              <Sparkles className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-gold-soft font-bold">
              Traditional Invitation Booklet
            </h2>
            <p className="mt-2 text-sm text-foreground/75 font-serif max-w-xl mx-auto">
              Swipe or tap through the traditional wedding cards inscribed with sacred Gujarati verses,
              auspicious muhurats, and timeless miniature art.
            </p>
          </div>
        </Reveal>

        {/* Tab Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CARDS.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveIdx(i)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-serif transition-all duration-300",
                activeIdx === i
                  ? "bg-gradient-to-r from-[#c59b48] to-[#e5c97f] text-[#0d211a] font-bold shadow-md scale-105"
                  : "border border-gold/30 bg-black/30 text-gold-soft/80 hover:border-gold/60",
              )}
            >
              {c.titleGujarati.split("&")[0]?.trim()}
            </button>
          ))}
        </div>

        {/* The Luxury Physical-style Wedding Card Display */}
        <div className="mt-10 relative">
          <div className="relative mx-auto max-w-4xl rounded-[2rem] border-4 border-[#c59b48] bg-gradient-to-br from-[#8a1c2d] via-[#6e1322] to-[#4d0b16] p-3 sm:p-5 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
            {/* Inner Gold Inset Frame */}
            <div className="rounded-[1.4rem] border-2 border-gold/60 bg-[#fffef8] p-5 sm:p-8 text-[#2b1c0d] shadow-inner">
              <div className="grid gap-6 md:grid-cols-12 items-center">
                {/* Left Column: Classical Miniature Painting */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl border-2 border-[#c59b48] shadow-md bg-stone-100">
                    <img
                      src={card.imageSrc}
                      alt={card.titleEnglish}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 border border-gold/40 pointer-events-none rounded-2xl" />
                  </div>
                  <span className="mt-2 text-[10px] font-serif uppercase tracking-widest text-[#7a5720]">
                    {card.badge}
                  </span>
                </div>

                {/* Right Column: Auspicious Poetry & Event Details */}
                <div className="md:col-span-7 flex flex-col justify-between h-full text-center md:text-left">
                  <div>
                    {/* Auspicious header */}
                    <div className="border-b border-[#e2cca1] pb-3 mb-4">
                      <p className="text-xs font-serif tracking-[0.2em] text-[#8a1c2d] uppercase font-bold">
                        ॥ શ્રી ગણેશાય નમઃ ॥
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#8a1c2d]">
                        {card.titleGujarati}
                      </h3>
                      <p className="font-serif text-sm text-[#7a5720] italic font-medium">
                        {card.titleEnglish}
                      </p>
                    </div>

                    {/* Gujarati Poetry */}
                    <div className="rounded-xl bg-[#faf4e8] border border-[#e5d5b8] p-4 text-[#3d2410] font-serif text-sm leading-relaxed">
                      {card.poetryLines.map((line, idx) => (
                        <p
                          key={idx}
                          className={cn(
                            "py-0.5",
                            line.startsWith("“") ? "font-bold text-[#8a1c2d]" : "",
                          )}
                        >
                          {line}
                        </p>
                      ))}
                    </div>

                    {/* Specific Sub-timings if any */}
                    {card.subTimings && (
                      <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-serif">
                        {card.subTimings.map((st, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg bg-[#f4ebe0] p-2 border border-[#dfcca9]"
                          >
                            <span className="text-[#8a1c2d] font-bold block">{st.time}</span>
                            <span className="text-[#4a2e16]">{st.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Date & Time */}
                    <div className="mt-4 pt-3 border-t border-[#e2cca1] flex flex-wrap justify-between items-center gap-2 text-xs font-serif text-[#4a2e16]">
                      <div>
                        <span className="font-bold text-[#8a1c2d] block text-sm">
                          {card.dateGujarati}
                        </span>
                        <span className="text-[11px] text-[#7a5720]">{card.dateEnglish}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-[#8a1c2d] block text-sm">
                          {card.timeGujarati}
                        </span>
                        <span className="text-[11px] text-[#7a5720]">{card.timeEnglish}</span>
                      </div>
                    </div>

                    {/* Venue */}
                    <div className="mt-3 text-xs font-serif text-[#553b22] bg-[#fbf6ec] p-2.5 rounded-lg border border-[#e8dcc6]">
                      <span className="font-bold text-[#8a1c2d]">મંગલ સ્થાન (Venue):</span>{" "}
                      {card.venueDisplay}
                    </div>
                  </div>

                  {/* Card Bottom Note */}
                  <div className="mt-5 flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[#8a1c2d] italic font-serif">
                      કિશન સંગ નિધિ (શોના) · ડિસેમ્બર ૨૦૨૬
                    </span>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="flex items-center gap-1 rounded-full border border-[#c59b48] bg-[#f5eccb] px-3 py-1 text-xs text-[#6e4610] hover:bg-[#e7d9b0] transition-colors"
                    >
                      <Share2 className="h-3 w-3" />
                      <span>Share Card</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous wedding card"
            className="absolute left-1 sm:-left-6 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border-2 border-gold bg-[#122b22] text-gold shadow-xl hover:scale-110 transition-transform z-10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next wedding card"
            className="absolute right-1 sm:-right-6 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border-2 border-gold bg-[#122b22] text-gold shadow-xl hover:scale-110 transition-transform z-10"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Card Counter Dots */}
        <div className="mt-6 flex justify-center items-center gap-2">
          {CARDS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                activeIdx === i ? "w-8 bg-gold" : "w-2.5 bg-gold/30 hover:bg-gold/60",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
