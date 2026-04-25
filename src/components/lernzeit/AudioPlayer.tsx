import { useState, useRef, useEffect } from "react";
import { Play, Pause, RotateCcw, Volume2 } from "lucide-react";

export interface Track { label: string; src: string; }

interface AudioPlayerProps { tracks: Track[]; }

const fmt = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

export const AudioPlayer = ({ tracks }: AudioPlayerProps) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying]     = useState(false);
  const [current, setCurrent]     = useState(0);
  const [duration, setDuration]   = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime   = () => setCurrent(audio.currentTime);
    const onDur    = () => setDuration(audio.duration || 0);
    const onEnded  = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("durationchange", onDur);
    audio.addEventListener("loadedmetadata", onDur);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("durationchange", onDur);
      audio.removeEventListener("loadedmetadata", onDur);
      audio.removeEventListener("ended", onEnded);
    };
  }, [activeIdx]);

  const selectTrack = (i: number) => {
    setActiveIdx(i);
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setTimeout(() => audioRef.current?.load(), 0);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audioRef.current.currentTime = ((e.clientX - rect.left) / rect.width) * duration;
  };

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div className="bg-olive/8 border border-olive/20 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Volume2 className="w-4 h-4 text-olive/60 flex-shrink-0" />
        <p className="font-sans text-xs font-semibold text-olive/70 uppercase tracking-widest">Audio tracks</p>
      </div>

      {/* Track selector */}
      <div className="flex gap-2 flex-wrap">
        {tracks.map((t, i) => (
          <button
            key={i}
            onClick={() => selectTrack(i)}
            className={`px-4 py-1.5 rounded-full font-sans text-xs font-semibold transition-all ${
              activeIdx === i ? "bg-olive text-cream shadow-sm" : "bg-sage text-olive hover:bg-sage-2"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Player controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-terracotta text-cream flex items-center justify-center flex-shrink-0 hover:bg-terracotta/90 transition-colors shadow-md active:scale-95"
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        <div className="flex-1 space-y-1.5">
          <p className="font-sans text-sm font-semibold text-olive leading-tight">{tracks[activeIdx].label}</p>
          <div
            className="w-full h-2.5 bg-sage rounded-full cursor-pointer"
            onClick={seek}
          >
            <div className="h-2.5 bg-terracotta rounded-full pointer-events-none transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between font-sans text-[10px] text-olive/50">
            <span>{fmt(current)}</span>
            <span>{duration ? fmt(duration) : "--:--"}</span>
          </div>
        </div>

        <button
          onClick={() => { if (audioRef.current) { audioRef.current.currentTime = 0; setCurrent(0); setPlaying(false); } }}
          title="Restart"
          className="w-9 h-9 rounded-full bg-sage flex items-center justify-center hover:bg-sage-2 transition-colors flex-shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 text-olive" />
        </button>
      </div>

      <audio ref={audioRef} src={tracks[activeIdx].src} preload="metadata" />
    </div>
  );
};
