import { useEffect, useState } from "react";
import {
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  Play,
  Power,
  Tv,
  Unlock,
  Volume2,
  VolumeX
} from "lucide-react";

export const TV_CHANNELS = [
  {
    id: "cinema",
    num: "01",
    name: "Cinema 4K",
    program: "Neon Horizon",
    meta: "4K HDR · Dolby Atmos",
    duration: 7420,
    startSec: 2534,
    accent: "#60A5FA"
  },
  {
    id: "sports",
    num: "02",
    name: "Sports Live",
    program: "Premier Cup Final",
    meta: "LIVE · 60 FPS",
    duration: 5400,
    startSec: 4452,
    accent: "#C9F31D",
    isLive: true
  },
  {
    id: "series",
    num: "03",
    name: "Originals",
    program: "Midnight Ledger · S2",
    meta: "Full HD · Ep 04",
    duration: 3180,
    startSec: 1125,
    accent: "#F59E0B"
  },
  {
    id: "kids",
    num: "04",
    name: "Kids HD",
    program: "Sky Island Quest",
    meta: "HD · U/A 7+",
    duration: 1800,
    startSec: 640,
    accent: "#34D399"
  }
];

function formatTime(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function ChannelBackdrop({ channelId, playing }) {
  const motionClass = playing ? "transition-transform duration-[4000ms] ease-in-out scale-[1.04]" : "scale-100";

  if (channelId === "cinema") {
    return (
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full ${motionClass}`}
      >
        <defs>
          <linearGradient id="tvCinemaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09112B" />
            <stop offset="55%" stopColor="#1D3A7A" />
            <stop offset="100%" stopColor="#0B132B" />
          </linearGradient>
          <radialGradient id="tvCinemaGlow" cx="65%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#09112B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#tvCinemaSky)" />
        <rect width="800" height="450" fill="url(#tvCinemaGlow)" />
        {/* Horizon Sun / Moon */}
        <circle cx="520" cy="195" r="78" fill="#60A5FA" opacity="0.22" />
        <circle cx="520" cy="195" r="54" fill="#93C5FD" opacity="0.4" />
        {/* Futuristic Skyline */}
        <path
          d="M0 320 L48 320 L48 210 L96 210 L96 270 L134 270 L134 150 L186 150 L186 250 L236 250 L236 185 L292 185 L292 290 L356 290 L356 130 L414 130 L414 240 L460 240 L460 200 L504 200 L504 275 L574 275 L574 165 L632 165 L632 255 L688 255 L688 190 L744 190 L744 295 L800 295 L800 450 L0 450 Z"
          fill="#0B1536"
        />
        {/* Neon Window Grid */}
        <g fill="#C9F31D" opacity="0.65">
          <rect x="148" y="170" width="8" height="4" />
          <rect x="164" y="170" width="8" height="4" />
          <rect x="148" y="186" width="8" height="4" />
          <rect x="372" y="152" width="10" height="4" />
          <rect x="390" y="152" width="10" height="4" />
          <rect x="372" y="168" width="10" height="4" />
          <rect x="590" y="185" width="9" height="4" />
          <rect x="608" y="185" width="9" height="4" />
        </g>
        {/* Water Reflection */}
        <rect x="0" y="330" width="800" height="120" fill="#070E24" opacity="0.82" />
        <g stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="2">
          <line x1="460" y1="352" x2="585" y2="352" />
          <line x1="485" y1="370" x2="560" y2="370" />
          <line x1="440" y1="388" x2="600" y2="388" />
        </g>
        {/* Light Beam */}
        <polygon
          points="360,450 495,60 555,60 440,450"
          fill="#C9F31D"
          opacity={playing ? "0.08" : "0.03"}
        />
      </svg>
    );
  }

  if (channelId === "sports") {
    return (
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full ${motionClass}`}
      >
        <defs>
          <linearGradient id="tvPitch" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071929" />
            <stop offset="42%" stopColor="#0D2847" />
            <stop offset="43%" stopColor="#14532D" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#tvPitch)" />
        {/* Stadium Floodlights */}
        <circle cx="150" cy="70" r="90" fill="#FFFFFF" opacity="0.16" />
        <circle cx="650" cy="70" r="90" fill="#FFFFFF" opacity="0.16" />
        <rect x="115" y="42" width="70" height="22" rx="4" fill="#E2E8F0" opacity="0.85" />
        <rect x="615" y="42" width="70" height="22" rx="4" fill="#E2E8F0" opacity="0.85" />
        {/* Crowd Silhouette Tier */}
        <path d="M0 190 Q400 150 800 190 L800 225 L0 225 Z" fill="#0B1D3A" />
        {/* Pitch Markings */}
        <g stroke="#86EFAC" strokeOpacity="0.45" strokeWidth="3" fill="none">
          <line x1="0" y1="225" x2="800" y2="225" />
          <line x1="400" y1="225" x2="400" y2="450" />
          <ellipse cx="400" cy="330" rx="110" ry="44" />
          <path d="M80 265 L190 265 L170 390 L25 390 Z" />
          <path d="M720 265 L610 265 L630 390 L775 390 Z" />
        </g>
        {/* Players & Ball */}
        <circle cx="330" cy="322" r="10" fill="#C9F31D" />
        <circle cx="435" cy="306" r="10" fill="#60A5FA" />
        <circle cx="475" cy="346" r="10" fill="#60A5FA" />
        <circle cx="385" cy="326" r="6" fill="#FFFFFF" />
      </svg>
    );
  }

  if (channelId === "series") {
    return (
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full ${motionClass}`}
      >
        <defs>
          <linearGradient id="tvSeriesBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#121829" />
            <stop offset="55%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#2A1B12" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#tvSeriesBg)" />
        {/* Penthouse Window Frame */}
        <g stroke="#0F172A" strokeWidth="10" opacity="0.75">
          <line x1="200" y1="0" x2="200" y2="450" />
          <line x1="480" y1="0" x2="480" y2="450" />
          <line x1="0" y1="305" x2="800" y2="305" />
        </g>
        {/* Bokeh City Lights */}
        <g opacity="0.65">
          <circle cx="110" cy="210" r="18" fill="#F59E0B" opacity="0.4" />
          <circle cx="290" cy="185" r="24" fill="#60A5FA" opacity="0.35" />
          <circle cx="370" cy="235" r="14" fill="#F59E0B" opacity="0.5" />
          <circle cx="585" cy="195" r="28" fill="#FBBF24" opacity="0.32" />
          <circle cx="670" cy="245" r="16" fill="#38BDF8" opacity="0.4" />
        </g>
        {/* Desk Lamp Warm Cone */}
        <polygon points="620,165 510,450 755,450" fill="#F59E0B" opacity="0.14" />
        <rect x="0" y="340" width="800" height="110" fill="#090D16" opacity="0.85" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${motionClass}`}
    >
      <defs>
        <linearGradient id="tvKidsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="65%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#tvKidsSky)" />
      {/* Warm Sun */}
      <circle cx="655" cy="95" r="54" fill="#FDE047" />
      <circle cx="655" cy="95" r="76" fill="#FEF08A" opacity="0.28" />
      {/* Fluffy Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="150" cy="115" r="34" />
        <circle cx="188" cy="108" r="42" />
        <circle cx="230" cy="118" r="30" />
        <circle cx="430" cy="86" r="28" />
        <circle cx="465" cy="80" r="36" />
        <circle cx="502" cy="90" r="25" />
      </g>
      {/* Floating Green Islands */}
      <path d="M120 295 Q240 250 360 295 L320 355 Q240 375 160 355 Z" fill="#854D0E" />
      <ellipse cx="240" cy="292" rx="126" ry="30" fill="#22C55E" />
      <path d="M460 265 Q590 215 710 265 L675 335 Q585 360 500 335 Z" fill="#92400E" />
      <ellipse cx="585" cy="260" rx="132" ry="32" fill="#4ADE80" />
      {/* Rainbow Arc */}
      <path
        d="M235 280 A175 150 0 0 1 580 245"
        fill="none"
        stroke="#C9F31D"
        strokeWidth="12"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UpiQrSvg() {
  return (
    <svg viewBox="0 0 72 72" className="h-20 w-20 rounded-lg bg-white p-1.5 shadow-sm" aria-label="UPI QR Code">
      <rect width="72" height="72" fill="#FFFFFF" />
      <g fill="#172554">
        <rect x="4" y="4" width="20" height="20" rx="2" />
        <rect x="8" y="8" width="12" height="12" fill="#FFFFFF" />
        <rect x="11" y="11" width="6" height="6" />
        <rect x="48" y="4" width="20" height="20" rx="2" />
        <rect x="52" y="8" width="12" height="12" fill="#FFFFFF" />
        <rect x="55" y="11" width="6" height="6" />
        <rect x="4" y="48" width="20" height="20" rx="2" />
        <rect x="8" y="52" width="12" height="12" fill="#FFFFFF" />
        <rect x="11" y="55" width="6" height="6" />
        <rect x="30" y="6" width="5" height="5" />
        <rect x="38" y="10" width="5" height="5" />
        <rect x="30" y="18" width="8" height="5" />
        <rect x="6" y="30" width="6" height="6" />
        <rect x="16" y="34" width="6" height="6" />
        <rect x="28" y="30" width="14" height="14" rx="2" fill="#2563EB" />
        <rect x="32" y="34" width="6" height="6" fill="#C9F31D" />
        <rect x="48" y="30" width="6" height="6" />
        <rect x="58" y="32" width="8" height="6" />
        <rect x="30" y="50" width="6" height="6" />
        <rect x="40" y="54" width="8" height="6" />
        <rect x="52" y="50" width="6" height="8" />
        <rect x="60" y="60" width="8" height="8" />
      </g>
    </svg>
  );
}

export function SmartTvSimulator({
  mode = "unlocked",
  onModeChange,
  compact = false
}) {
  const [channelId, setChannelId] = useState("cinema");
  const [poweredOn, setPoweredOn] = useState(true);
  const [booting, setBooting] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(68);
  const [showVolumeOsd, setShowVolumeOsd] = useState(false);
  const [channelOsd, setChannelOsd] = useState(false);
  const [elapsedMap, setElapsedMap] = useState(() =>
    Object.fromEntries(TV_CHANNELS.map((c) => [c.id, c.startSec]))
  );

  const activeIndex = TV_CHANNELS.findIndex((c) => c.id === channelId);
  const activeChannel = TV_CHANNELS[activeIndex] || TV_CHANNELS[0];
  const currentSec = elapsedMap[activeChannel.id] ?? activeChannel.startSec;

  useEffect(() => {
    if (!poweredOn || booting || !playing || mode === "locked") return;
    const id = setInterval(() => {
      setElapsedMap((prev) => ({
        ...prev,
        [activeChannel.id]:
          (prev[activeChannel.id] + 1) % activeChannel.duration
      }));
    }, 1000);
    return () => clearInterval(id);
  }, [poweredOn, booting, playing, mode, activeChannel.id, activeChannel.duration]);

  const selectChannel = (nextId) => {
    if (!poweredOn) {
      handlePowerToggle();
    }
    setChannelId(nextId);
    setPlaying(true);
    setChannelOsd(true);
    setTimeout(() => setChannelOsd(false), 1800);
  };

  const stepChannel = (delta) => {
    const nextIdx = (activeIndex + delta + TV_CHANNELS.length) % TV_CHANNELS.length;
    selectChannel(TV_CHANNELS[nextIdx].id);
  };

  const adjustVolume = (delta) => {
    if (!poweredOn) return;
    setMuted(false);
    setVolume((v) => Math.max(0, Math.min(100, v + delta)));
    setShowVolumeOsd(true);
    setTimeout(() => setShowVolumeOsd(false), 1500);
  };

  const handlePowerToggle = () => {
    if (poweredOn) {
      setPoweredOn(false);
      setBooting(false);
    } else {
      setPoweredOn(true);
      setBooting(true);
      setTimeout(() => setBooting(false), 850);
    }
  };

  const glowClass = !poweredOn
    ? "bg-transparent"
    : mode === "locked"
      ? "bg-vermilion/25"
      : mode === "reminder"
        ? "bg-amber-400/20"
        : "bg-cobalt/30";

  const ledClass = !poweredOn
    ? "bg-vermilion-soft"
    : mode === "locked"
      ? "bg-vermilion-soft animate-pulse"
      : "bg-lime";

  return (
    <div className="space-y-4">
      {/* Top EMI Control Strip (Full Mode) */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${poweredOn ? "bg-lime" : "bg-vermilion-soft"}`} />
            <span className="font-mono text-xs text-lime uppercase tracking-wider">
              {poweredOn ? `TV Online · CH ${activeChannel.num}` : "TV Standby"}
            </span>
          </div>

          <div className="inline-flex flex-wrap rounded-xl bg-carbon-card p-1 border border-white/10 gap-1">
            {[
              { id: "unlocked", label: "Live TV", icon: Unlock },
              { id: "reminder", label: "Send Reminder", icon: BellRing },
              { id: "locked", label: "Lock TV", icon: Lock }
            ].map((btn) => {
              const Icon = btn.icon;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    if (!poweredOn) handlePowerToggle();
                    onModeChange?.(btn.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === btn.id ? "bg-lime text-carbon" : "text-white/75 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Realistic Smart TV Hardware Frame + Stand */}
      <div className="relative mx-auto w-full max-w-2xl pt-1">
        {/* Ambient Bias Backlight */}
        <div className={`pointer-events-none absolute inset-x-8 top-4 bottom-10 rounded-3xl blur-2xl transition-colors duration-500 ${glowClass}`} />

        {/* TV Panel Chassis */}
        <div className="relative rounded-2xl bg-[#070B19] p-[6px] sm:p-[9px] shadow-[0_24px_45px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/20">
          {/* Top Camera / Mic Bezel Dot */}
          <div className="pointer-events-none absolute top-[3px] left-1/2 -translate-x-1/2 h-1 w-8 rounded-full bg-white/15" />

          {/* 16:9 Screen Surface */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#040711]">
            {!poweredOn ? (
              <button
                type="button"
                onClick={handlePowerToggle}
                className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B1226] via-[#040711] to-[#02040A] text-white/60 hover:text-lime transition"
              >
                <Power className="h-8 w-8" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  TV Standby · Click to Power On
                </span>
              </button>
            ) : booting ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#070D22]">
                <Tv className="h-9 w-9 text-lime animate-pulse" />
                <p className="font-mono text-xs font-bold tracking-widest text-white">
                  ANDROID TV · LOCKVERSE GUARD
                </p>
                <div className="mt-1 h-1 w-32 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-lime" />
                </div>
              </div>
            ) : (
              <>
                {/* Live Channel Picture */}
                <ChannelBackdrop channelId={activeChannel.id} playing={playing && mode !== "locked"} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/60" />

                {/* Top TV OSD Header */}
                <div className="relative z-10 flex items-center justify-between px-3 sm:px-4 pt-2.5 sm:pt-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-black/55 backdrop-blur-sm px-2 py-1 font-mono text-[10px] font-bold text-white border border-white/15">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          playing && mode !== "locked" ? "bg-lime animate-pulse" : "bg-amber-400"
                        }`}
                      />
                      <span>{activeChannel.isLive ? "LIVE" : playing ? "PLAYING" : "PAUSED"}</span>
                    </span>
                    <span className="hidden sm:inline rounded-md bg-black/45 px-2 py-1 font-mono text-[10px] text-white/80">
                      CH {activeChannel.num} · {activeChannel.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] text-white/85">
                    <span className="rounded bg-black/50 px-2 py-0.5 border border-white/10">
                      {activeChannel.meta}
                    </span>
                  </div>
                </div>

                {/* Channel Switch / Volume OSD Toast */}
                {(channelOsd || showVolumeOsd) && (
                  <div className="relative z-10 mx-auto mt-3 w-fit rounded-xl bg-black/75 backdrop-blur-md border border-lime/40 px-3.5 py-1.5 font-mono text-xs font-bold text-lime">
                    {showVolumeOsd
                      ? muted
                        ? "AUDIO MUTED"
                        : `VOLUME ${volume}%`
                      : `CH ${activeChannel.num} · ${activeChannel.program}`}
                  </div>
                )}

                {/* Bottom Player Info, Scrubber & Interactive Channel Dock */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4 space-y-2.5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm sm:text-lg font-bold leading-tight text-white drop-shadow">
                        {activeChannel.program}
                      </p>
                      <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-white/75">
                        <span>{formatTime(currentSec)}</span>
                        <div className="h-1 w-24 sm:w-40 overflow-hidden rounded-full bg-white/25">
                          <div
                            className="h-full rounded-full bg-lime transition-all duration-500"
                            style={{ width: `${Math.min(100, (currentSec / activeChannel.duration) * 100)}%` }}
                          />
                        </div>
                        <span>{formatTime(activeChannel.duration)}</span>
                      </div>
                    </div>

                    {/* Equalizer Indicator when Playing */}
                    {playing && mode !== "locked" && !muted && (
                      <div className="hidden sm:flex items-end gap-0.5 h-4 pb-0.5" aria-hidden="true">
                        <span className="w-1 bg-lime rounded-full animate-pulse h-2" />
                        <span className="w-1 bg-lime rounded-full animate-pulse h-4" />
                        <span className="w-1 bg-lime rounded-full animate-pulse h-3" />
                        <span className="w-1 bg-lime rounded-full animate-pulse h-3.5" />
                      </div>
                    )}
                  </div>

                  {/* Interactive Android TV Channel Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                    {TV_CHANNELS.map((ch) => {
                      const active = ch.id === activeChannel.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => selectChannel(ch.id)}
                          className={`group rounded-lg px-2 py-1.5 text-left border backdrop-blur-md transition flex items-center justify-between gap-1 ${
                            active
                              ? "bg-lime text-carbon border-lime font-bold shadow"
                              : "bg-black/55 text-white/85 border-white/15 hover:border-lime/60"
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block truncate text-[10px] sm:text-xs font-bold">
                              {ch.name}
                            </span>
                          </div>
                          <Play
                            className={`h-3 w-3 shrink-0 ${
                              active ? "text-carbon fill-carbon" : "text-lime"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Non-Intrusive EMI Reminder Overlay (while TV keeps playing) */}
                {mode === "reminder" && (
                  <div className="absolute right-2 sm:right-4 top-9 sm:top-12 z-20 max-w-[185px] sm:max-w-[230px] rounded-xl sm:rounded-2xl border border-lime/60 bg-carbon/95 backdrop-blur-md p-2.5 sm:p-3.5 shadow-2xl">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-lime">
                      <BellRing className="h-3.5 w-3.5" />
                      <span>EMI Due in 2 Days</span>
                    </div>
                    <p className="mt-1 text-[11px] text-white/80">
                      Pay ₹1,850 to keep uninterrupted Smart TV streaming.
                    </p>
                    <button
                      type="button"
                      onClick={() => onModeChange?.("unlocked")}
                      className="mt-2 w-full rounded-lg bg-lime py-1.5 text-[11px] font-extrabold text-carbon hover:bg-lime-deep transition"
                    >
                      Pay ₹1,850 Now
                    </button>
                  </div>
                )}

                {/* Full-Screen Lockverse EMI Lock Overlay */}
                {mode === "locked" && (
                  <div className="absolute inset-0 z-30 flex items-center justify-center bg-carbon/92 backdrop-blur-md p-2.5 sm:p-4">
                    <div className="flex flex-row items-center gap-3 sm:gap-4 rounded-2xl border border-vermilion/60 bg-carbon-card/95 p-3 sm:p-5 max-w-md w-full shadow-2xl">
                      <div className="shrink-0">
                        <UpiQrSvg />
                      </div>
                      <div className="text-center sm:text-left">
                        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-vermilion-soft">
                          <Lock className="h-3.5 w-3.5" />
                          <span>Smart TV EMI Locked</span>
                        </div>
                        <p className="mt-1 text-base sm:text-lg font-bold text-white">
                          Pay ₹1,850 to Resume
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-white/65">
                          ID: LV-TV-9042 · Support: +91 88826 53043
                        </p>
                        <button
                          type="button"
                          onClick={() => onModeChange?.("unlocked")}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-lime px-4 py-2 text-xs font-extrabold text-carbon hover:bg-lime-deep transition"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Simulate UPI Unlock</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* TV Bottom Chin + Brand Badge + Status LED */}
          <div className="flex items-center justify-between px-3 pt-1.5 pb-0.5">
            <span className="font-mono text-[9px] tracking-[0.22em] text-white/35">
              4K UHD · ANDROID TV
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-white/65">
              LOCKVERSE
            </span>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-white/15" />
              <span className={`h-1.5 w-1.5 rounded-full ${ledClass}`} />
            </div>
          </div>
        </div>

        {/* Realistic Dual TV Stand Legs & Studio Surface Shadow */}
        <div className="relative mx-auto flex w-[68%] justify-between px-6">
          <div className="h-4 sm:h-5 w-3 -skew-x-[24deg] rounded-b bg-gradient-to-b from-slate-500 to-slate-800 shadow" />
          <div className="h-4 sm:h-5 w-3 skew-x-[24deg] rounded-b bg-gradient-to-b from-slate-500 to-slate-800 shadow" />
        </div>
        <div className="mx-auto h-1.5 w-[78%] rounded-full bg-black/55 blur-[2px]" />
      </div>

      {/* Interactive TV Remote Controls (Full Mode) */}
      {!compact && (
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center sm:justify-between gap-2 rounded-2xl border border-white/10 bg-carbon-card px-3 sm:px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePowerToggle}
              title="Power On / Off"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition border ${
                poweredOn
                  ? "bg-carbon text-lime border-lime/40"
                  : "bg-vermilion/20 text-vermilion-soft border-vermilion/40"
              }`}
            >
              <Power className="h-3.5 w-3.5" />
              <span>{poweredOn ? "Power" : "Turn On"}</span>
            </button>

            <button
              type="button"
              disabled={!poweredOn || mode === "locked"}
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-carbon px-3 py-1.5 text-xs font-bold text-white border border-white/10 hover:border-lime disabled:opacity-40 transition"
            >
              {playing ? <Pause className="h-3.5 w-3.5 text-lime" /> : <Play className="h-3.5 w-3.5 text-lime" />}
              <span>{playing ? "Pause" : "Play"}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!poweredOn || mode === "locked"}
              onClick={() => stepChannel(-1)}
              className="rounded-lg bg-carbon p-1.5 text-white/80 hover:text-lime border border-white/10 disabled:opacity-40"
              aria-label="Previous channel"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-[11px] text-white/75 px-1">
              CH {activeChannel.num}
            </span>
            <button
              type="button"
              disabled={!poweredOn || mode === "locked"}
              onClick={() => stepChannel(1)}
              className="rounded-lg bg-carbon p-1.5 text-white/80 hover:text-lime border border-white/10 disabled:opacity-40"
              aria-label="Next channel"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!poweredOn}
              onClick={() => setMuted((m) => !m)}
              className="rounded-lg bg-carbon p-1.5 text-lime border border-white/10 disabled:opacity-40"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? <VolumeX className="h-4 w-4 text-vermilion-soft" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              disabled={!poweredOn}
              onClick={() => adjustVolume(-10)}
              className="rounded-lg bg-carbon px-2 py-1 font-mono text-xs font-bold text-white/80 hover:text-lime border border-white/10 disabled:opacity-40"
            >
              -
            </button>
            <span className="font-mono text-[11px] text-white/70 w-9 text-center">
              {muted ? "MUTE" : `${volume}%`}
            </span>
            <button
              type="button"
              disabled={!poweredOn}
              onClick={() => adjustVolume(10)}
              className="rounded-lg bg-carbon px-2 py-1 font-mono text-xs font-bold text-white/80 hover:text-lime border border-white/10 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
