import { useEffect, useState } from "react";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  CreditCard,
  Lock,
  Pause,
  Play,
  PhoneCall,
  Send,
  ShieldCheck,
  Unlock
} from "lucide-react";

const BRANDS = [
  {
    id: "apex",
    name: "Apex FinCorp",
    short: "AF",
    domain: "lock.apexfin.in",
    accent: "#C9F31D",
    badgeBg: "bg-lime text-carbon",
    phoneHeader: "bg-lime/15 border-lime/40 text-lime"
  },
  {
    id: "nova",
    name: "NovaPay EMI",
    short: "NP",
    domain: "emi.novapay.io",
    accent: "#60A5FA",
    badgeBg: "bg-cobalt text-white",
    phoneHeader: "bg-cobalt/25 border-cobalt-bright/40 text-cobalt-bright"
  },
  {
    id: "metro",
    name: "Metro Mobility",
    short: "MM",
    domain: "fleet.metroev.in",
    accent: "#34D399",
    badgeBg: "bg-emerald-400 text-carbon",
    phoneHeader: "bg-emerald-400/15 border-emerald-400/40 text-emerald-300"
  }
];

const STATES = [
  {
    id: "unlocked",
    label: "Active / Paid",
    adminCmd: "All EMIs Clear",
    syncText: "Policy Synced · 0.8s",
    deviceTitle: "Device Unlocked",
    deviceSub: "Next EMI due 05 Feb · All apps open"
  },
  {
    id: "reminder",
    label: "Send Reminder",
    adminCmd: "Push T-2 Day Banner",
    syncText: "Banner Pushed · 0.4s",
    deviceTitle: "EMI Due Tomorrow",
    deviceSub: "Pay ₹2,400 via UPI to avoid lock"
  },
  {
    id: "locked",
    label: "Lock Device",
    adminCmd: "Enforce Overdue Lock",
    syncText: "Device Locked · 0.8s",
    deviceTitle: "Device Locked",
    deviceSub: "Overdue EMI · SOS & Shop Call open"
  }
];

export function WhiteLabelSimulator() {
  const [brandId, setBrandId] = useState("apex");
  const [stateIdx, setStateIdx] = useState(1);
  const [autoCycle, setAutoCycle] = useState(true);
  const [syncPulse, setSyncPulse] = useState(false);

  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];
  const current = STATES[stateIdx] || STATES[0];

  const triggerState = (nextIdx, manual = false) => {
    if (manual) setAutoCycle(false);
    setStateIdx(nextIdx);
    setSyncPulse(true);
    setTimeout(() => setSyncPulse(false), 650);
  };

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setStateIdx((prev) => (prev + 1) % STATES.length);
      setSyncPulse(true);
      setTimeout(() => setSyncPulse(false), 650);
    }, 3000);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const isLocked = current.id === "locked";
  const isReminder = current.id === "reminder";

  return (
    <div className="rounded-[28px] border border-cobalt/35 bg-carbon p-5 sm:p-6 text-white shadow-bento dot-grid-dark space-y-5">
      {/* Top Brand Switcher ("Your brand, your logo") */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-1.5">
          {BRANDS.map((b) => {
            const active = b.id === brandId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrandId(b.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-white text-carbon shadow"
                    : "bg-carbon-card text-white/75 border border-white/10 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-extrabold ${b.badgeBg}`}
                >
                  {b.short}
                </span>
                <span>{b.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAutoCycle((a) => !a)}
          className="inline-flex items-center gap-1 rounded-xl bg-carbon-card border border-white/15 px-2.5 py-1.5 font-mono text-[10px] font-bold text-lime hover:border-lime transition"
        >
          {autoCycle ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{autoCycle ? "Auto Flow" : "Manual"}</span>
        </button>
      </div>

      {/* Working Process Stage: Branded Admin Portal -> Cloud Sync -> Customer Phone */}
      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_auto_0.95fr] lg:grid-cols-1 xl:grid-cols-[1.05fr_auto_0.95fr] gap-4 items-center">
        {/* Left: White-Label Admin Portal */}
        <div className="rounded-2xl border border-white/15 bg-carbon-card p-4 space-y-3.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[11px] font-extrabold ${brand.badgeBg}`}
              >
                {brand.short}
              </span>
              <div className="leading-tight">
                <span className="block text-xs font-bold text-white">{brand.name}</span>
                <span className="block font-mono text-[9px] text-lime">{brand.domain}</span>
              </div>
            </div>
            <span className="rounded-md bg-carbon px-2 py-0.5 font-mono text-[9px] text-white/65 border border-white/10">
              ADMIN
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-carbon p-2 border border-white/10">
              <span className="block font-mono text-sm font-bold text-lime">1,240</span>
              <span className="block font-mono text-[9px] text-white/55">ACTIVE KEYS</span>
            </div>
            <div className="rounded-xl bg-carbon p-2 border border-white/10">
              <span className="block font-mono text-sm font-bold text-cobalt-bright">30s</span>
              <span className="block font-mono text-[9px] text-white/55">QR ENROLL</span>
            </div>
          </div>

          {/* Interactive Lock Engine Commands */}
          <div className="space-y-1.5">
            <span className="block font-mono text-[9px] uppercase tracking-wider text-white/50">
              Dispatch Command
            </span>
            {STATES.map((st, idx) => {
              const active = idx === stateIdx;
              const Icon = st.id === "locked" ? Lock : st.id === "reminder" ? BellRing : Unlock;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => triggerState(idx, true)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-bold transition flex items-center justify-between border ${
                    active
                      ? st.id === "locked"
                        ? "bg-vermilion text-white border-vermilion"
                        : "bg-lime text-carbon border-lime"
                      : "bg-carbon text-white/80 border-white/10 hover:border-white/30"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{st.label}</span>
                  </span>
                  <Send className={`h-3 w-3 ${active ? "opacity-100" : "opacity-40"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Live Engine Sync Beam */}
        <div className="flex sm:flex-col items-center justify-center gap-1.5 py-1">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
              syncPulse
                ? "bg-lime text-carbon border-lime scale-110 shadow-[0_0_20px_rgba(201,243,29,0.6)]"
                : "bg-carbon-card text-lime border-lime/40"
            }`}
          >
            <ArrowRight className="h-4 w-4 sm:rotate-0 rotate-90" />
          </div>
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-lime text-center max-w-[78px]">
            {current.syncText}
          </span>
        </div>

        {/* Right: Branded Customer Device Preview */}
        <div className="mx-auto w-full max-w-[215px] rounded-[30px] border-[5px] border-carbon-soft bg-[#0A132F] p-3 flex flex-col justify-between min-h-[278px] shadow-2xl">
          <div className="flex items-center justify-between font-mono text-[9px] text-white/60 px-1">
            <span>10:42</span>
            <span className="h-2.5 w-10 rounded-full bg-carbon-card" />
            <span>5G</span>
          </div>

          {/* Custom Branded App Header on Customer Phone */}
          <div className={`mt-2 rounded-xl border px-2.5 py-1.5 flex items-center gap-2 ${brand.phoneHeader}`}>
            <span
              className={`flex h-5 w-5 items-center justify-center rounded font-mono text-[9px] font-extrabold shrink-0 ${brand.badgeBg}`}
            >
              {brand.short}
            </span>
            <span className="text-[10px] font-bold truncate">{brand.name}</span>
          </div>

          {/* Live Device Lock / Reminder / Paid Screen */}
          <div
            className={`my-auto rounded-2xl border p-3 text-center transition-all duration-300 ${
              isLocked
                ? "border-vermilion bg-vermilion/15"
                : isReminder
                  ? "border-lime/60 bg-carbon-card"
                  : "border-emerald-400/40 bg-carbon-card"
            }`}
          >
            <div
              className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
                isLocked
                  ? "bg-vermilion text-white"
                  : isReminder
                    ? "bg-lime text-carbon"
                    : "bg-emerald-400/20 text-emerald-300"
              }`}
            >
              {isLocked ? (
                <Lock className="h-4 w-4" />
              ) : isReminder ? (
                <BellRing className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </div>

            <p className="text-xs font-bold text-white">{current.deviceTitle}</p>
            <p className="mt-1 text-[10px] text-white/70 leading-snug">{current.deviceSub}</p>

            {isLocked || isReminder ? (
              <button
                type="button"
                onClick={() => triggerState(0, true)}
                className="mt-2.5 w-full rounded-lg bg-lime py-1.5 text-[10px] font-extrabold text-carbon hover:bg-lime-deep transition inline-flex items-center justify-center gap-1"
              >
                <CreditCard className="h-3 w-3" />
                <span>Pay ₹2,400 &amp; Unlock</span>
              </button>
            ) : (
              <div className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-carbon px-2.5 py-1 font-mono text-[9px] text-lime border border-lime/30">
                <ShieldCheck className="h-3 w-3" />
                <span>Protected by {brand.name}</span>
              </div>
            )}

            {isLocked && (
              <div className="mt-1.5 inline-flex items-center gap-1 font-mono text-[9px] text-white/60">
                <PhoneCall className="h-2.5 w-2.5 text-lime" />
                <span>SOS Always Open</span>
              </div>
            )}
          </div>

          <div className="mx-auto h-1 w-12 rounded-full bg-white/25" />
        </div>
      </div>

      {/* Bottom Engine Status Caption */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-[10px] text-white/60">
        <span>WHITE-LABEL ENGINE · {brand.domain}</span>
        <span className="text-lime">{current.adminCmd}</span>
      </div>
    </div>
  );
}
