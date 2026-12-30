import { useEffect, useState } from "react";
import {
  BellRing,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  Wifi
} from "lucide-react";

const ANDROID_FEATURES = [
  {
    id: "reminder",
    label: "EMI Reminder",
    icon: BellRing,
    title: "EMI Due Tomorrow",
    body: "Pay ₹1,650 via UPI to keep all apps active.",
    cta: "Pay ₹1,650 Now",
    note: "UPI Verified · Next Due 05 Feb"
  },
  {
    id: "lock",
    label: "Lock / Unlock",
    icon: Lock,
    title: "Overdue App Lock",
    body: "Apps restricted until EMI settles. SOS stays open.",
    cta: "Pay & Unlock",
    note: "All Apps Unlocked in 0.8s"
  },
  {
    id: "uninstall",
    label: "Stop Uninstall",
    icon: ShieldAlert,
    title: "Removal Deflected",
    body: "Device Owner policy blocks APK uninstall.",
    cta: "Test Uninstall",
    note: "Uninstall Attempt Blocked"
  },
  {
    id: "reset",
    label: "Block Reset",
    icon: RotateCcw,
    title: "Factory Reset Locked",
    body: "FRP & recovery wipe disabled during loan term.",
    cta: "Test Reset",
    note: "FRP Hardware Guard Held"
  },
  {
    id: "sim",
    label: "SIM Swap Alert",
    icon: CreditCard,
    title: "New SIM Detected",
    body: "SIM 1 changed · Dealer portal alerted instantly.",
    cta: "Log Alert",
    note: "Dealer SMS & Webhook Sent"
  },
  {
    id: "gps",
    label: "Live GPS",
    icon: MapPin,
    title: "28.627° N · 77.365° E",
    body: "Sector 62, Noida · Live cell + GPS lock.",
    cta: "Ping GPS",
    note: "Live Ping Updated (0.4s)"
  }
];

const APP_ICONS = ["YT", "WA", "CAM", "WEB", "PLAY", "GAME"];

export function AndroidSimulator({ compact = false }) {
  const [featureId, setFeatureId] = useState("reminder");
  const [note, setNote] = useState("");
  const [actionPulse, setActionPulse] = useState(false);
  const [unlockedOverride, setUnlockedOverride] = useState(false);
  const [autoScan, setAutoScan] = useState(true);

  const active = ANDROID_FEATURES.find((f) => f.id === featureId) || ANDROID_FEATURES[0];

  useEffect(() => {
    if (!autoScan) return;
    const timer = setInterval(() => {
      setFeatureId((prev) => {
        const idx = ANDROID_FEATURES.findIndex((f) => f.id === prev);
        return ANDROID_FEATURES[(idx + 1) % ANDROID_FEATURES.length].id;
      });
      setNote("");
      setUnlockedOverride(false);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoScan]);

  const selectFeature = (id) => {
    setAutoScan(false);
    setFeatureId(id);
    setNote("");
    setUnlockedOverride(false);
  };

  const triggerAction = () => {
    setAutoScan(false);
    setActionPulse(true);
    setNote(active.note);
    if (active.id === "lock") {
      setUnlockedOverride((u) => !u);
    }
    setTimeout(() => setActionPulse(false), 700);
  };

  const isLockedScreen = active.id === "lock" && !unlockedOverride;

  return (
    <div className={`stage-enter grid grid-cols-1 ${compact ? "sm:grid-cols-[1.05fr_0.95fr] gap-4" : "md:grid-cols-[1.1fr_0.9fr] gap-8"} items-center`}>
      {/* Left Feature Matrix */}
      <div className={compact ? "space-y-2.5" : "space-y-4"}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-lime">
            Android Guard Features
          </span>
          <button
            type="button"
            onClick={() => setAutoScan((a) => !a)}
            className="rounded-lg bg-carbon-card border border-white/15 px-2 py-0.5 font-mono text-[10px] font-bold text-lime hover:border-lime transition"
          >
            {autoScan ? "Auto: ON" : "Manual"}
          </button>
        </div>

        <div className={`grid grid-cols-2 ${compact ? "gap-2" : "gap-2.5"}`}>
          {ANDROID_FEATURES.map((tile) => {
            const Icon = tile.icon;
            const sel = tile.id === featureId;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => selectFeature(tile.id)}
                className={`group rounded-xl text-left border transition-all duration-300 flex flex-col justify-between ${
                  compact ? "p-2.5 gap-1.5" : "rounded-2xl p-4 gap-3"
                } ${
                  sel
                    ? "bg-lime text-carbon border-lime shadow-lg -translate-y-0.5"
                    : "bg-carbon-card text-white border-white/10 hover:border-lime/50 hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <Icon className={`${compact ? "w-4 h-4" : "w-5 h-5"} transition-transform duration-300 ${sel ? "text-carbon scale-110" : "text-lime"}`} />
                  {sel && (
                    <span className="h-1.5 w-1.5 rounded-full bg-carbon animate-ping" />
                  )}
                </div>
                <span className={`${compact ? "text-xs" : "text-sm"} font-bold`}>{tile.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Animated Android Phone Hardware Frame */}
      <div className="flex justify-center">
        <div
          className={`relative border-carbon-soft bg-[#09122E] flex flex-col justify-between shadow-2xl overflow-hidden ${
            compact
              ? "w-[196px] aspect-[1/1.76] rounded-[28px] border-[5px] p-2.5"
              : "w-[252px] aspect-[1/1.94] rounded-[36px] border-[7px] p-3.5"
          }`}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-lime/15 to-transparent scan-sweep" />

          <div className="relative z-10 flex justify-between items-center font-mono text-[10px] text-white/70">
            <span>11:12</span>
            <span className="h-2.5 w-2.5 rounded-full bg-carbon-card ring-2 ring-white/10" />
            <span className="inline-flex items-center gap-1">
              <Wifi className="h-3 w-3 text-lime" />
              <span>88%</span>
            </span>
          </div>

          <div key={active.id} className="stage-enter relative z-10 my-auto space-y-2.5">
            {active.id === "gps" && (
              <div className="h-24 rounded-xl bg-carbon-card border border-lime/40 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 dot-grid-dark opacity-60" />
                <span className="beacon-ring absolute h-12 w-12 rounded-full bg-lime/35" />
                <span className="beacon-ring absolute h-20 w-20 rounded-full border border-lime/30" />
                <MapPin className="relative w-6 h-6 text-lime" />
              </div>
            )}

            {active.id === "lock" && (
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-carbon-card/80 p-2 border border-white/10">
                {APP_ICONS.map((app) => (
                  <div
                    key={app}
                    className={`rounded-lg py-2 text-center font-mono text-[9px] font-bold border transition-all duration-300 ${
                      isLockedScreen
                        ? "bg-vermilion/20 border-vermilion/40 text-white/40"
                        : "bg-lime/15 border-lime/40 text-lime"
                    }`}
                  >
                    {isLockedScreen ? "LOCK" : app}
                  </div>
                ))}
              </div>
            )}

            {(active.id === "uninstall" || active.id === "reset") && (
              <div className="flex items-center justify-center gap-2 rounded-xl bg-carbon-card border border-cobalt-bright/40 py-2.5 px-3">
                <ShieldCheck className="h-5 w-5 text-lime animate-pulse" />
                <span className="font-mono text-[10px] font-bold text-cobalt-bright">
                  {active.id === "uninstall" ? "DEVICE ADMIN PROTECTED" : "FRP HARDWARE LOCKED"}
                </span>
              </div>
            )}

            {active.id === "sim" && (
              <div className="flex items-center justify-between rounded-xl bg-carbon-card border border-vermilion/50 px-3 py-2 font-mono text-[10px]">
                <span className="text-white/60 line-through">SIM 1 · ORIG</span>
                <span className="text-vermilion-soft font-bold animate-pulse">NEW SIM ALERT</span>
              </div>
            )}

            <div
              className={`rounded-2xl border p-4 transition-all duration-300 ${
                isLockedScreen
                  ? "bg-vermilion/15 border-vermilion/60"
                  : "bg-carbon-card border-white/15"
              } ${actionPulse ? "scale-[1.03] border-lime" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase text-lime">Lockverse Guard</span>
                {isLockedScreen ? (
                  <Lock className="h-3.5 w-3.5 text-vermilion-soft animate-pulse" />
                ) : (
                  <Unlock className="h-3.5 w-3.5 text-lime" />
                )}
              </div>
              <p className="mt-1.5 text-base font-bold text-white">
                {active.id === "lock" && unlockedOverride ? "Phone Unlocked" : active.title}
              </p>
              <p className="mt-1 text-xs text-white/70">{active.body}</p>

              <button
                type="button"
                onClick={triggerAction}
                className="btn-carbon mt-3 w-full rounded-xl py-2 text-xs font-bold border-lime/40 transition active:scale-95"
              >
                {active.id === "lock" && unlockedOverride ? "Lock Again" : active.cta}
              </button>

              {isLockedScreen && (
                <div className="mt-2 flex items-center justify-center gap-1 font-mono text-[9px] text-white/65">
                  <PhoneCall className="h-2.5 w-2.5 text-lime" />
                  <span>Emergency SOS Always Active</span>
                </div>
              )}
            </div>

            <p className="flex items-center justify-center gap-1 font-mono text-[10px] text-lime">
              <CheckCircle2 className="w-3 h-3" />
              <span>{note || "Live Sync Active · 0.8s"}</span>
            </p>
          </div>

          <div className="relative z-10 mx-auto h-1 w-16 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

