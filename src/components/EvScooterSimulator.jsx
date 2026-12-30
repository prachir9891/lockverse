import { useEffect, useState } from "react";
import {
  BatteryCharging,
  CheckCircle2,
  Gauge,
  Lock,
  MapPin,
  Power,
  ShieldCheck,
  Volume2,
  Zap
} from "lucide-react";

function ScooterVisual({ running, gear, locked, decelerating, locating }) {
  const spinClass = running ? (gear === "sport" ? "wheel-spin-sport" : "wheel-spin-eco") : "";
  const roadClass = running ? (gear === "sport" ? "road-scroll-sport" : "road-scroll-eco") : "";
  const hubGlow = locked
    ? "#FF6B4A"
    : running
      ? "#C9F31D"
      : "#60A5FA";

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0A132F] via-[#0E183A] to-[#070D22] p-4 sm:p-5">
      {/* Top Live Telemetry Pill Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-bold border ${
            locked
              ? "bg-vermilion/20 text-vermilion-soft border-vermilion/40"
              : decelerating
                ? "bg-amber-400/15 text-amber-300 border-amber-400/40"
                : running
                  ? "bg-lime/15 text-lime border-lime/40"
                  : "bg-cobalt/20 text-cobalt-bright border-cobalt/40"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              locked
                ? "bg-vermilion-soft animate-pulse"
                : running
                  ? "bg-lime animate-pulse"
                  : "bg-cobalt-bright"
            }`}
          />
          <span>
            {locked
              ? "PARK-LOCK ENGAGED · 0 KM/H"
              : decelerating
                ? "SAFE-STOPPING TO 0 KM/H..."
                : running
                  ? `RIDING · ${gear.toUpperCase()} MODE`
                  : "IGNITION READY · PARKED"}
          </span>
        </span>

        <span className="inline-flex items-center gap-1 text-white/75">
          <BatteryCharging className="h-3.5 w-3.5 text-lime" />
          <span>88% SOC · 94 km</span>
        </span>
      </div>

      {/* Studio Scooter Illustration Stage */}
      <div className="relative my-3 flex items-center justify-center">
        {/* Ambient Ground / Motor Glow */}
        <div
          className={`pointer-events-none absolute bottom-3 h-10 w-3/4 rounded-full blur-2xl transition-colors duration-500 ${
            locked ? "bg-vermilion/30" : running ? "bg-lime/25" : "bg-cobalt/25"
          }`}
        />

        {/* Locate / Horn Pulse Rings */}
        {locating && (
          <div className="pointer-events-none absolute right-[18%] top-[24%] flex items-center justify-center">
            <span className="beacon-ring absolute h-16 w-16 rounded-full border-2 border-lime/70" />
            <span className="beacon-ring absolute h-24 w-24 rounded-full border border-cobalt-bright/50" />
          </div>
        )}

        <svg
          viewBox="0 0 460 220"
          className="w-full max-w-[420px] h-auto select-none"
          aria-label="Lockverse EV Scooter Simulator"
        >
          <defs>
            <linearGradient id="headlightCone" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor={locating ? "#C9F31D" : "#93C5FD"} stopOpacity="0.65" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="deckBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E3270" />
              <stop offset="100%" stopColor="#0B132B" />
            </linearGradient>
            <clipPath id="roadClip">
              <rect x="20" y="188" width="420" height="16" />
            </clipPath>
          </defs>

          {/* Moving Road Track */}
          <line x1="20" y1="190" x2="440" y2="190" stroke="#334155" strokeWidth="2" />
          <g clipPath="url(#roadClip)">
            <g className={roadClass}>
              {[0, 64, 128, 192, 256, 320, 384, 448].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="196"
                  width="32"
                  height="3"
                  rx="1.5"
                  fill={running ? "#C9F31D" : "#475569"}
                  opacity={running ? "0.65" : "0.35"}
                />
              ))}
            </g>
          </g>

          {/* Headlight Beam (when running or locating) */}
          {(running || locating) && !locked && (
            <polygon points="325,68 455,34 455,112" fill="url(#headlightCone)" />
          )}

          {/* Rear Wheel (center: 120, 158) */}
          <g>
            <circle cx="120" cy="158" r="32" fill="#070B19" stroke="#334155" strokeWidth="6" />
            <circle cx="120" cy="158" r="24" fill="none" stroke={hubGlow} strokeWidth="2" strokeOpacity="0.55" />
            <g style={{ transformOrigin: "120px 158px" }} className={spinClass}>
              <line x1="120" y1="135" x2="120" y2="181" stroke="#64748B" strokeWidth="2.5" />
              <line x1="97" y1="158" x2="143" y2="158" stroke="#64748B" strokeWidth="2.5" />
              <line x1="104" y1="142" x2="136" y2="174" stroke="#64748B" strokeWidth="2" />
              <line x1="136" y1="142" x2="104" y2="174" stroke="#64748B" strokeWidth="2" />
            </g>
            <circle cx="120" cy="158" r="8" fill={hubGlow} />
          </g>

          {/* Front Wheel (center: 332, 158) */}
          <g>
            <circle cx="332" cy="158" r="32" fill="#070B19" stroke="#334155" strokeWidth="6" />
            <circle cx="332" cy="158" r="24" fill="none" stroke={hubGlow} strokeWidth="2" strokeOpacity="0.55" />
            <g style={{ transformOrigin: "332px 158px" }} className={spinClass}>
              <line x1="332" y1="135" x2="332" y2="181" stroke="#64748B" strokeWidth="2.5" />
              <line x1="309" y1="158" x2="355" y2="158" stroke="#64748B" strokeWidth="2.5" />
              <line x1="316" y1="142" x2="348" y2="174" stroke="#64748B" strokeWidth="2" />
              <line x1="348" y1="142" x2="316" y2="174" stroke="#64748B" strokeWidth="2" />
            </g>
            <circle cx="332" cy="158" r="7" fill={hubGlow} />
          </g>

          {/* Rear Swingarm & Fender */}
          <path d="M120 158 L178 148" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <path d="M84 134 Q118 112 152 132" fill="none" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />

          {/* Main EV Chassis / Battery Deck */}
          <path
            d="M142 128 L272 128 Q294 128 300 144 L292 154 L156 154 Q138 154 134 140 Z"
            fill="url(#deckBody)"
            stroke="#3B82F6"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {/* Battery / Energy Bar inside Deck */}
          <rect x="166" y="138" width="98" height="6" rx="3" fill="#091024" />
          <rect
            x="168"
            y="139"
            width={locked ? "18" : running ? "84" : "68"}
            height="4"
            rx="2"
            fill={locked ? "#FF6B4A" : "#C9F31D"}
          />

          {/* Seat & Rear Body Cowling */}
          <path
            d="M104 106 Q142 96 196 106 L210 128 L124 128 Q102 124 104 106 Z"
            fill="#172554"
            stroke="#60A5FA"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          {/* Seat Cushion */}
          <path d="M120 102 Q158 92 204 102 Q198 110 124 110 Z" fill="#0F172A" />

          {/* Rear Tail Brake Light */}
          <rect
            x="100"
            y="108"
            width="9"
            height="6"
            rx="3"
            fill={locked || !running ? "#FF6B4A" : "#E84A27"}
          />

          {/* Front Stem, Fork & Apron */}
          <path d="M276 144 L296 56" stroke="#1E3270" strokeWidth="13" strokeLinecap="round" />
          <path d="M294 84 L332 158" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <path d="M290 66 Q320 74 326 112 L286 122 Z" fill="#172554" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.5" />

          {/* Handlebar & Digital Cluster */}
          <path d="M284 52 L316 52" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <rect x="275" y="45" width="16" height="9" rx="3" fill="#0F172A" stroke="#C9F31D" strokeWidth="1.2" />
          {/* Headlight Lens */}
          <ellipse
            cx="322"
            cy="68"
            rx="6"
            ry="9"
            fill={locked ? "#475569" : running || locating ? "#C9F31D" : "#93C5FD"}
          />
        </svg>

        {/* Locked Overlay Badge on Scooter */}
        {locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-carbon/55 backdrop-blur-[1.5px] rounded-xl">
            <div className="flex items-center gap-2 rounded-xl border border-vermilion/60 bg-carbon px-3.5 py-2 shadow-xl">
              <Lock className="h-4 w-4 text-vermilion-soft" />
              <span className="font-mono text-xs font-bold text-white">
                IGNITION IMMOBILIZED
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Live Locate / GPS Banner */}
      {locating && (
        <div className="mb-2 flex items-center justify-center gap-1.5 rounded-xl bg-lime/15 border border-lime/35 px-3 py-1.5 font-mono text-[11px] font-bold text-lime">
          <MapPin className="h-3.5 w-3.5" />
          <span>Horn &amp; Blinker Triggered · Sector 62, Noida</span>
        </div>
      )}
    </div>
  );
}

export function EvScooterSimulator({
  status = "paid",
  onStatusChange,
  compact = false
}) {
  const [started, setStarted] = useState(true);
  const [gear, setGear] = useState("sport");
  const [speed, setSpeed] = useState(45);
  const [locating, setLocating] = useState(false);

  const isOverdue = status === "overdue";
  const targetSpeed = !isOverdue && started ? (gear === "sport" ? 45 : 28) : 0;
  const decelerating = isOverdue && speed > 0;
  const locked = isOverdue && speed === 0;
  const running = !locked && speed > 0;

  useEffect(() => {
    if (speed === targetSpeed) return;
    const timer = setInterval(() => {
      setSpeed((prev) => {
        if (prev === targetSpeed) return prev;
        const step = prev < targetSpeed ? 5 : -5;
        const next = prev + step;
        if ((step > 0 && next >= targetSpeed) || (step < 0 && next <= targetSpeed)) {
          return targetSpeed;
        }
        return next;
      });
    }, 85);
    return () => clearInterval(timer);
  }, [speed, targetSpeed]);

  const handleTogglePower = () => {
    if (isOverdue) return;
    setStarted((prev) => !prev);
  };

  const handleLocate = () => {
    setLocating(true);
    setTimeout(() => setLocating(false), 2200);
  };

  const handleSetStatus = (next) => {
    onStatusChange?.(next);
    if (next === "paid") {
      setStarted(true);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Status & Mode Controls (Full Mode) */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-carbon-card p-1 border border-white/10">
            <button
              type="button"
              onClick={() => handleSetStatus("paid")}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                status === "paid" ? "bg-lime text-carbon" : "text-white/70 hover:text-white"
              }`}
            >
              EMI Paid
            </button>
            <button
              type="button"
              onClick={() => handleSetStatus("overdue")}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                status === "overdue" ? "bg-vermilion text-white" : "text-white/70 hover:text-white"
              }`}
            >
              EMI Overdue
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isOverdue}
              onClick={handleTogglePower}
              className="btn-carbon rounded-xl px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 border-lime/40 disabled:opacity-45"
            >
              <Power className="w-3.5 h-3.5 text-lime" />
              <span>{started && !isOverdue ? "Stop Scooter" : "Start Scooter"}</span>
            </button>

            <button
              type="button"
              disabled={isOverdue}
              onClick={() => setGear((g) => (g === "sport" ? "eco" : "sport"))}
              className="rounded-xl bg-carbon-card border border-white/15 px-3.5 py-2 text-xs font-bold hover:border-lime disabled:opacity-45 transition"
            >
              Mode: {gear.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={handleLocate}
              className="rounded-xl bg-carbon-card border border-white/15 px-3 py-2 text-xs font-bold text-lime hover:border-lime inline-flex items-center gap-1 transition"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Locate</span>
            </button>
          </div>
        </div>
      )}

      {/* Scooter Visual + Live Digital Cluster */}
      <div className={compact ? "space-y-3" : "grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] gap-4 items-stretch"}>
        <ScooterVisual
          running={running}
          gear={gear}
          locked={locked}
          decelerating={decelerating}
          locating={locating}
        />

        {/* Digital Telemetry Cluster */}
        <div className="rounded-2xl border border-white/15 bg-carbon-card p-4 sm:p-5 flex flex-col justify-between text-center">
          <div className="flex items-center justify-between font-mono text-[10px] text-white/60">
            <span className="inline-flex items-center gap-1 text-lime">
              <Gauge className="h-3.5 w-3.5" />
              <span>CLUSTER</span>
            </span>
            <span>{gear.toUpperCase()}</span>
          </div>

          <div className="my-3">
            <span className="font-mono text-5xl sm:text-6xl font-bold text-white tabular-nums">
              {speed}
            </span>
            <span className="block font-mono text-[11px] text-white/55 mt-1">KM/H</span>
          </div>

          {locked ? (
            <button
              type="button"
              onClick={() => handleSetStatus("paid")}
              className="w-full rounded-xl bg-lime py-2.5 px-3 text-xs font-extrabold text-carbon hover:bg-lime-deep transition inline-flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Pay EMI &amp; Unlock</span>
            </button>
          ) : decelerating ? (
            <div className="rounded-xl bg-amber-400/15 border border-amber-400/35 py-2 px-2 text-[11px] font-mono text-amber-200">
              Coast to 0 km/h...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-carbon py-2 px-2 text-[11px] font-mono text-white/80">
              <Zap className="h-3.5 w-3.5 text-lime" />
              <span>{started ? `Motor Active (${gear.toUpperCase()})` : "Parked · Ready"}</span>
            </div>
          )}
        </div>
      </div>

      {/* Compact Controls Row (Hero Workbench) */}
      {compact ? (
        <div className="flex gap-2">
          <button
            type="button"
            disabled={isOverdue}
            onClick={handleTogglePower}
            className="btn-carbon flex-1 rounded-xl py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <Power className="w-4 h-4 text-lime" />
            <span>{locked ? "Immobilized" : started ? "Stop Motor" : "Start Motor"}</span>
          </button>
          <button
            type="button"
            disabled={isOverdue}
            onClick={() => setGear((g) => (g === "sport" ? "eco" : "sport"))}
            className="rounded-xl bg-carbon-card border border-white/15 px-3 py-2 text-xs font-bold hover:border-lime disabled:opacity-45"
          >
            {gear.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={handleLocate}
            className="rounded-xl bg-carbon-card border border-white/15 px-3 py-2 text-xs font-bold text-lime hover:border-lime"
            title="Locate & Horn"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 text-xs text-white/65">
          <ShieldCheck className="h-4 w-4 text-lime shrink-0" />
          <span>Locks only when parked at 0 km/h. Never interrupts a moving ride.</span>
        </p>
      )}
    </div>
  );
}
