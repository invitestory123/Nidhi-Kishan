import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music, Sparkles, Disc3 } from "lucide-react";
import { cn } from "@/lib/utils";

type Track = {
  id: "shubhaarambh" | "shehnai" | "flute" | "vedic";
  name: string;
  gujaratiName: string;
  description: string;
  tempo?: number;
};

const TRACKS: Track[] = [
  {
    id: "shubhaarambh",
    name: "Shubhaarambh (શુભારંભ)",
    gujaratiName: "હે રંગાઈ જાને રંગમાં... (Festive Shehnai & Dhol)",
    description: "Original wedding celebration track featuring ecstatic shehnai, dhol beats & Gujarati vocals.",
  },
  {
    id: "shehnai",
    name: "Mangal Shehnai & Sitar",
    gujaratiName: "Auspicious Shehnai Raga",
    description: "Joyful celebratory Indian wedding melody with auspicious chimes",
    tempo: 120,
  },
  {
    id: "flute",
    name: "Divine Bansuri & Melodies",
    gujaratiName: "Classical Flute Harmony",
    description: "Soothing classical flute raga celebrating love and union",
    tempo: 90,
  },
  {
    id: "vedic",
    name: "Vedic Om & Sacred Tanpura",
    gujaratiName: "Cosmic 136.1Hz Meditation",
    description: "Harmonic meditative Om with sacred temple dawn bells",
    tempo: 60,
  },
];

export function AudioPlayer({ visible }: { visible: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track["id"]>("shubhaarambh");
  const [panelOpen, setPanelOpen] = useState(false);
  const [volume, setVolume] = useState(0.55);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const hasAutoStarted = useRef(false);

  // Auto-play on envelope reveal / user entrance
  useEffect(() => {
    if (visible && !hasAutoStarted.current) {
      hasAutoStarted.current = true;
      if (audioRef.current && currentTrack === "shubhaarambh") {
        audioRef.current.volume = volume;
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay waiting for next user touch/tap
          });
      }
    }
  }, [visible, volume, currentTrack]);

  // Initialize or resume AudioContext
  const getContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.value = volume;
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      gainNodeRef.current = gain;
    }
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    return { ctx: audioCtxRef.current, gain: gainNodeRef.current! };
  };

  // Play a realistic Indian classical sitar/flute/shehnai tone
  const playNote = (freq: number, duration: number, type: "shehnai" | "vedic" | "flute" = "shehnai") => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;
    const ctx = audioCtxRef.current;
    const dest = gainNodeRef.current;

    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    if (type === "shehnai") {
      // Shehnai has rich nasal harmonics (sawtooth + slight pitch bend)
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      // Subtle pitch bend characteristic of Indian vocal / shehnai meend
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, ctx.currentTime + duration * 0.4);
      osc.frequency.exponentialRampToValueAtTime(freq, ctx.currentTime + duration);

      noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    } else if (type === "vedic") {
      // Vedic chant: deep warm sine wave + triangle harmonics
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 0.3);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    } else {
      // Bansuri / Flute: soft sine + breath harmonic
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      // vibrato
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.12);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    }

    osc.connect(noteGain);
    noteGain.connect(dest);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  // Temple bell / ghanta chime
  const playBell = (freq = 1175) => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;
    const ctx = audioCtxRef.current;
    const dest = gainNodeRef.current;

    const osc = ctx.createOscillator();
    const bellGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    bellGain.gain.setValueAtTime(0.15, ctx.currentTime);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

    osc.connect(bellGain);
    bellGain.connect(dest);
    osc.start();
    osc.stop(ctx.currentTime + 2.5);
  };

  // Indian classical raga sequence loops (Raga Yaman & Bilawal celebratory notes)
  useEffect(() => {
    if (currentTrack === "shubhaarambh" || !isPlaying) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const { ctx } = getContext();

    // Raga scales in Hz:
    // C# / Sa (277.18), Re (311.13), Ga (349.23), Ma (369.99 / 392.00), Pa (415.30), Dha (466.16), Ni (523.25), High Sa (554.37)
    const sa = 277.18;
    const re = 311.13;
    const ga = 349.23;
    const tivraMa = 392.0;
    const pa = 415.3;
    const dha = 466.16;
    const ni = 523.25;
    const highSa = 554.37;

    let step = 0;

    if (currentTrack === "shehnai") {
      const melody = [
        sa, ga, pa, dha, ni, highSa, ni, dha, pa, ga, re, sa,
        ga, pa, highSa, ni, highSa, pa, ga, re, sa,
      ];
      timerRef.current = window.setInterval(() => {
        const note = melody[step % melody.length] ?? 0;
        playNote(note, 0.7, "shehnai");
        if (step % 6 === 0) playBell(1175);
        step++;
      }, 550);
    } else if (currentTrack === "vedic") {
      // Cosmic OM (136.1 Hz) + Tanpura drone + temple bell
      const omFreq = 136.1;
      const paFreq = 204.15;
      timerRef.current = window.setInterval(() => {
        playNote(omFreq, 3.8, "vedic");
        playNote(paFreq, 3.2, "vedic");
        if (step % 2 === 0) playBell(880);
        step++;
      }, 2400);
    } else {
      // Flute Raga
      const fluteMelody = [
        pa, dha, ni, highSa, highSa, ni, dha, pa,
        ga, tivraMa, pa, ga, re, sa,
      ];
      timerRef.current = window.setInterval(() => {
        const note = fluteMelody[step % fluteMelody.length] ?? 0;
        playNote(note, 0.9, "flute");
        if (step % 4 === 0) playBell(1046.5);
        step++;
      }, 700);
    }

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, currentTrack]);

  // Adjust volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(volume, audioCtxRef.current.currentTime, 0.05);
    }
  }, [volume]);

  const togglePlay = () => {
    if (currentTrack === "shubhaarambh") {
      if (!audioRef.current) return;
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.volume = volume;
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    } else {
      getContext();
      setIsPlaying(!isPlaying);
    }
  };

  const selectTrack = (trackId: Track["id"]) => {
    setCurrentTrack(trackId);
    if (trackId === "shubhaarambh") {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.volume = volume;
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      getContext();
      setIsPlaying(true);
    }
  };

  if (!visible) return null;

  return (
    <>
      {/* Hidden audio element for high-quality studio track */}
      <audio
        ref={audioRef}
        src="/audio/shubhaarambh.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Audio Controller */}
      <div className="fixed bottom-5 left-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause spiritual music" : "Play spiritual wedding music"}
          className={cn(
            "group relative grid h-12 w-12 place-items-center rounded-full border border-gold/40 shadow-lg",
            "bg-gradient-to-br from-[#122b22] to-[#0b1c15] text-gold transition-all duration-300",
            "hover:scale-105 hover:border-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]",
            isPlaying && "ring-2 ring-gold/40 animate-pulse",
          )}
        >
          {isPlaying ? (
            <Volume2 className="h-5 w-5 text-gold-soft" />
          ) : (
            <VolumeX className="h-5 w-5 text-gold/70" />
          )}

          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gold"></span>
            </span>
          )}
        </button>

        {/* Music Options Pill */}
        <button
          type="button"
          onClick={() => setPanelOpen(!panelOpen)}
          className={cn(
            "flex items-center gap-1.5 rounded-full border border-gold/30 bg-[#122b22]/90 px-3.5 py-2 text-xs font-serif text-gold-soft backdrop-blur-md",
            "transition-all hover:border-gold hover:bg-[#1a382c]",
          )}
        >
          <Music className="h-3.5 w-3.5 text-gold" />
          <span className="hidden sm:inline">
            {isPlaying ? "Music Playing" : "Wedding Music"}
          </span>
          <span className="text-[10px] text-gold/80 font-medium">
            ({currentTrack === "shubhaarambh" ? "Shubhaarambh" : TRACKS.find((t) => t.id === currentTrack)?.name.split(" ")[1] ?? "Music"})
          </span>
        </button>
      </div>

      {/* Expanded Music Selector Modal/Drawer */}
      {panelOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border-2 border-gold/40 bg-gradient-to-b from-[#163328] to-[#0c1d16] p-6 text-foreground shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold/20 pb-3">
              <div className="flex items-center gap-2">
                <Disc3 className={cn("h-5 w-5 text-gold", isPlaying && "animate-spin")} />
                <div>
                  <h3 className="font-display text-xl text-gold-soft">Auspicious Wedding Music</h3>
                  <p className="text-[11px] text-gold/70 font-serif">Festive Melodies &amp; Sacred Harmonies</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="rounded-full p-1 text-gold/60 hover:text-gold hover:bg-gold/10"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => selectTrack(track.id)}
                  className={cn(
                    "w-full text-left rounded-xl p-3.5 border transition-all duration-200",
                    currentTrack === track.id
                      ? "border-gold bg-gold/15 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                      : "border-gold/15 bg-black/20 hover:border-gold/40 hover:bg-black/30",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-base text-gold-soft font-semibold">
                        {track.name}
                      </p>
                      <p className="text-xs text-gold/80 font-serif">{track.gujaratiName}</p>
                    </div>
                    {currentTrack === track.id && isPlaying && (
                      <span className="flex items-center gap-1 text-[11px] text-gold">
                        <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Playing
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-foreground/70 leading-relaxed">
                    {track.description}
                  </p>
                </button>
              ))}
            </div>

            {/* Volume control */}
            <div className="mt-5 border-t border-gold/20 pt-4 flex items-center justify-between gap-4">
              <span className="text-xs text-gold/80">Volume</span>
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-gold cursor-pointer"
              />
              <span className="text-xs text-gold/70 w-8 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="flex-1 rounded-xl bg-gradient-to-r from-[#c59b48] to-[#e4c379] py-2.5 text-center text-sm font-semibold text-[#122b22] shadow hover:brightness-105"
              >
                {isPlaying ? "Pause Music" : "Play Selected Track"}
              </button>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="rounded-xl border border-gold/30 px-4 py-2.5 text-sm text-gold-soft hover:bg-gold/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
