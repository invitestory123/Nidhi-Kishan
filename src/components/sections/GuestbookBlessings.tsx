import { useEffect, useState } from "react";
import { MessageSquareHeart, Send, Heart, Sparkles, Share2 } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { cn } from "@/lib/utils";

interface Blessing {
  id: string;
  name: string;
  relation: string;
  message: string;
  timeDisplay: string;
  likes: number;
}

const DEFAULT_BLESSINGS: Blessing[] = [
  {
    id: "1",
    name: "Mehta & Parikh Family",
    relation: "Family",
    message: "Heartfelt congratulations to Kishan & Nidhi (Krish & Shona) on your sacred union! May your journey be filled with eternal joy, prosperity, and love. Blessings from elders!",
    timeDisplay: "Auspicious Blessing",
    likes: 18,
  },
  {
    id: "2",
    name: "College Friends Group",
    relation: "Friends",
    message: "Heartiest congratulations Kishan & Shona! Cannot wait to dance at the Sangeet and celebrate this magnificent milestone in Ahmedabad!",
    timeDisplay: "Auspicious Blessing",
    likes: 24,
  },
  {
    id: "3",
    name: "Shah Family",
    relation: "Well-wishers",
    message: "Wishing Kishan and Nidhi a lifetime of unwavering love, happiness, and harmony as you begin this beautiful new sacred chapter together. Congratulations!",
    timeDisplay: "Auspicious Blessing",
    likes: 15,
  },
];

export function GuestbookBlessings() {
  const [blessings, setBlessings] = useState<Blessing[]>(DEFAULT_BLESSINGS);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend / Family");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("kishan_nidhi_blessings");
      if (stored) {
        const parsed = JSON.parse(stored) as Blessing[];
        if (parsed.length > 0) {
          setBlessings([...parsed, ...DEFAULT_BLESSINGS.filter(d => !parsed.some(p => p.id === d.id))]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newBlessing: Blessing = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation,
      message: message.trim(),
      timeDisplay: "Just now",
      likes: 1,
    };

    const updated = [newBlessing, ...blessings];
    setBlessings(updated);
    try {
      localStorage.setItem("kishan_nidhi_blessings", JSON.stringify(updated.slice(0, 20)));
    } catch {
      // ignore
    }

    setName("");
    setMessage("");
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `🎉 Heartiest Congratulations to Kishan & Nidhi (Shona) on your Wedding! 💍✨\n\nMay your journey through Saptapadi be filled with endless love, happiness, and prosperity! Looking forward to celebrating on 9-10-11 December 2026 in Ahmedabad.\n\n#KishanWedsNidhi`,
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  return (
    <section data-section="blessings" className="relative px-6 py-28 overflow-hidden bg-[#091a13]">
      <div className="relative mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Blessings &amp; Well Wishes"
          title="Shower Your Love on Kishan &amp; Nidhi"
          className="mx-auto max-w-2xl text-center"
        />

        <p className="mx-auto mt-4 max-w-xl text-center font-serif text-sm text-gold-soft/80">
          Leave your heartfelt blessings, prayers, and words of love for the couple. Your words
          become part of their eternal wedding keepsake.
        </p>

        {/* WhatsApp Direct Share Banner */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleWhatsAppSend}
            className="flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-950/70 px-5 py-2.5 text-xs font-serif text-emerald-200 hover:bg-emerald-900 transition-all shadow-md"
          >
            <Share2 className="h-4 w-4 text-emerald-400" />
            <span>Send Congratulations on WhatsApp</span>
          </button>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Form */}
          <div className="lg:col-span-5 rounded-3xl border border-gold/30 bg-gradient-to-b from-[#122e23] to-[#0c1f18] p-6 sm:p-8 shadow-xl">
            <h3 className="font-display text-2xl font-bold text-gold-soft flex items-center gap-2">
              <MessageSquareHeart className="h-5 w-5 text-gold" />
              <span>Write a Blessing</span>
            </h3>
            <p className="mt-1 text-xs text-foreground/70 font-serif">
              Share your heartfelt blessings and warm wishes
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-serif uppercase tracking-wider text-gold/80 mb-1">
                  Your Name / આપનું નામ *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Patel & Family"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gold/25 bg-black/30 px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-wider text-gold/80 mb-1">
                  Relationship / સંબંધ
                </label>
                <select
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  className="w-full rounded-xl border border-gold/25 bg-[#0e241c] px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none"
                >
                  <option value="Friend / Family">Friend / Family</option>
                  <option value="Groom's Side (કિશન પક્ષ)">Groom's Side (કિશન પક્ષ)</option>
                  <option value="Bride's Side (નિધિ - શોના પક્ષ)">Bride's Side (નિધિ - શોના પક્ષ)</option>
                  <option value="Well-wisher / શુભેચ્છક">Well-wisher / શુભેચ્છક</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-wider text-gold/80 mb-1">
                  Your Blessing Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your prayers, memories, or wedding wishes..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-gold/25 bg-black/30 p-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
                />
              </div>

              {/* Quick suggestion chips */}
              <div>
                <p className="text-[10px] text-gold/70 font-serif uppercase tracking-wider mb-1.5">
                  Tap to add quick blessing:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "સદા સુખી રહો! 🌸",
                    "Congratulations Kishan & Shona! ✨",
                    "અખંડ સૌભાગ્યવતી ભવ 🪔",
                    "Best wishes for a blissful marriage! 💐",
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setMessage((prev) => (prev ? `${prev} ${chip}` : chip))}
                      className="rounded-full border border-gold/20 bg-gold/5 px-2.5 py-1 text-[11px] text-gold-soft hover:bg-gold/15"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c59b48] via-[#e5c97f] to-[#c59b48] py-3 text-xs font-serif font-bold uppercase tracking-wider text-[#0e241c] hover:brightness-105 transition-all shadow-md mt-4"
              >
                <Send className="h-4 w-4" />
                <span>Submit Blessing</span>
              </button>

              {submitted && (
                <p className="text-center text-xs font-serif text-emerald-300 flex items-center justify-center gap-1.5 pt-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Thank you! Your loving blessing has been posted.</span>
                </p>
              )}
            </form>
          </div>

          {/* Right Blessings Stream */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gold/15">
              <h4 className="font-display text-xl text-gold-soft">Wall of Blessings</h4>
              <span className="text-xs text-gold/70 font-serif">
                {blessings.length} loving messages
              </span>
            </div>

            <div className="max-h-[500px] overflow-y-auto space-y-3.5 pr-1">
              {blessings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-gold/20 bg-gradient-to-r from-[#122b22] to-[#0c1f18] p-4.5 sm:p-5 shadow transition-all hover:border-gold/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-bold text-gold-soft">{b.name}</p>
                      <span className="text-[11px] font-serif text-gold/70">{b.relation}</span>
                    </div>
                    <span className="text-[10px] font-serif text-muted-foreground/70">
                      {b.timeDisplay}
                    </span>
                  </div>

                  <p className="mt-2.5 font-serif text-sm text-foreground/85 leading-relaxed">
                    “{b.message}”
                  </p>

                  <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-rose-300/80">
                    <Heart className="h-3.5 w-3.5 fill-rose-500/40 text-rose-400" />
                    <span>{b.likes} blessings</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
