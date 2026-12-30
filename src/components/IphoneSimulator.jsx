import { useEffect, useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Lock,
  PhoneCall,
  PhoneOff,
  ShieldCheck,
  Sparkles,
  Unlock
} from "lucide-react";

const IPHONE_STAGES = [
  {
    id: "t3",
    step: "T-3 Days",
    date: "Fri 2 Jan",
    badge: "Reminder",
    title: "EMI due in 3 days",
    body: "Pay early to avoid restrictions.",
    locked: false
  },
  {
    id: "due",
    step: "Due Day",
    date: "Mon 5 Jan",
    badge: "Due Today",
    title: "EMI due today",
    body: "Settle by tonight to keep active.",
    locked: false
  },
  {
    id: "missed",
    step: "Overdue",
    date: "Tue 6 Jan",
    badge: "MDM Locked",
    title: "iPhone Locked",
    body: "Pay EMI or call your shop.",
    locked: true
  },
  {
    id: "paid",
    step: "Settled",
    date: "Tue 6 Jan",
    badge: "Released",
    title: "EMI Received",
    body: "iPhone unlocked. Thank you.",
    locked: false
  }
];

export function IphoneSimulator({ compact = false }) {
  const [stageId, setStageId] = useState("t3");
  const [calling, setCalling] = useState(false);
  const [autoCycle, setAutoCycle] = useState(true);

  const stageIdx = IPHONE_STAGES.findIndex((s) => s.id === stageId);
  const active = IPHONE_STAGES[stageIdx] || IPHONE_STAGES[0];

  useEffect(() => {
    if (!autoCycle || calling) return;
    const timer = setInterval(() => {
      setStageId((prev) => {
        const idx = IPHONE_STAGES.findIndex((s) => s.id === prev);
        return IPHONE_STAGES[(idx + 1) % IPHONE_STAGES.length].id;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [autoCycle, calling]);

  const pickStage = (id) => {
    setAutoCycle(false);
    setCalling(false);
    setStageId(id);
  };

  return (
    <div className={`stage-enter grid grid-cols-1 ${compact ? "sm:grid-cols-[0.95fr_1.05fr] gap-4" : "md:grid-cols-[0.9fr_1.1fr] gap-8"} items-center`}>
      <div className="flex justify-center">
        <div
          className={`relative border-carbon-soft bg-gradient-to-b from-[#0E183A] via-[#0B1433] to-[#070E24] flex flex-col justify-between shadow-2xl overflow-hidden ${
            compact
              ? "w-[196px] aspect-[1/1.76] rounded-[30px] border-[5px] p-2.5"
              : "w-[252px] aspect-[1/1.94] rounded-[42px] border-[7px] p-3.5"
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-center gap-1.5 rounded-full bg-black px-3 py-1 transition-all duration-300 border ${
              calling
                ? "w-40 border-lime/60"
                : active.locked
                  ? "w-36 border-vermilion/60"
                  : "w-28 border-white/15"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                calling
                  ? "bg-lime animate-ping"
                  : active.locked
                    ? "bg-vermilion-soft animate-pulse"
                    : "bg-lime"
              }`}
            />
            <span className="font-mono text-[9px] font-bold text-white truncate">
              {calling ? "Shop Call" : active.badge}
            </span>
          </div>

          <div className="text-center pt-1">
            <span className="font-mono text-[10px] text-white/60 uppercase">
              {active.date}
            </span>
            <p className="text-4xl font-bold tracking-tight text-white">9:30</p>
          </div>

          {calling ? (
            <div className="stage-enter my-auto rounded-2xl border border-lime/50 bg-carbon-card p-4 text-center space-y-2.5">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-lime/20 relative">
                <span className="beacon-ring absolute inset-0 rounded-full border border-lime/60" />
                <PhoneCall className="w-5 h-5 text-lime" />
              </div>
              <p className="text-sm font-bold text-white">Calling Shop Desk</p>
              <div className="flex items-end justify-center gap-1 h-4" aria-hidden="true">
                {[0, 0.15, 0.3, 0.1, 0.25].map((delay, i) => (
                  <span
                    key={i}
                    style={{ animationDelay: `${delay}s` }}
                    className="wave-bar w-1 h-4 rounded-full bg-lime"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCalling(false)}
                className="btn-carbon w-full rounded-xl py-2 text-xs font-bold inline-flex items-center justify-center gap-1"
              >
                <PhoneOff className="w-3.5 h-3.5 text-vermilion-soft" />
                <span>End Call</span>
              </button>
            </div>
          ) : (
            <div
              key={active.id}
              className={`stage-enter my-auto rounded-2xl border p-4 transition-all duration-300 ${
                active.locked
                  ? "border-vermilion bg-vermilion/15"
                  : active.id === "paid"
                    ? "border-lime/60 bg-lime/10"
                    : "border-white/15 bg-carbon-card"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-lime uppercase">iOS ABM MDM</span>
                {active.locked ? (
                  <Lock className="h-3.5 w-3.5 text-vermilion-soft animate-pulse" />
                ) : active.id === "paid" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-lime" />
                ) : (
                  <BellRing className="h-3.5 w-3.5 text-cobalt-bright animate-pulse" />
                )}
              </div>

              <p className="mt-1.5 text-base font-bold text-white">{active.title}</p>
              <p className="mt-1 text-xs text-white/75">{active.body}</p>

              {active.locked ? (
                <div className="mt-3 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => pickStage("paid")}
                    className="rounded-xl bg-lime py-2 text-[11px] font-extrabold text-carbon hover:bg-lime-deep transition"
                  >
                    Pay Unlock
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      setCalling(true);
                    }}
                    className="btn-carbon rounded-xl py-2 text-[11px] font-bold"
                  >
                    Call Shop
                  </button>
                </div>
              ) : active.id === "paid" ? (
                <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-carbon/70 px-2.5 py-1.5 font-mono text-[10px] text-lime">
                  <Sparkles className="h-3 w-3" />
                  <span>Retail Profile Restored</span>
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-carbon/60 px-2.5 py-1.5 font-mono text-[10px] text-cobalt-bright">
                  <ShieldCheck className="h-3 w-3 text-lime" />
                  <span>Erase &amp; Profile Protected</span>
                </div>
              )}
            </div>
          )}

          <div className="mx-auto h-1 w-16 rounded-full bg-white/25" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-lime">
            Choose EMI Cycle Day
          </p>
          <button
            type="button"
            onClick={() => setAutoCycle((a) => !a)}
            className="rounded-lg bg-carbon-card border border-white/15 px-2.5 py-1 font-mono text-[10px] font-bold text-lime hover:border-lime transition"
          >
            {autoCycle ? "Auto Cycle: ON" : "Manual Mode"}
          </button>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-carbon-card">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              active.locked ? "bg-vermilion-soft" : "bg-lime"
            }`}
            style={{ width: `${((stageIdx + 1) / IPHONE_STAGES.length) * 100}%` }}
          />
        </div>

        <div className={`grid grid-cols-2 ${compact ? "gap-2" : "gap-2.5"}`}>
          {IPHONE_STAGES.map((st, idx) => {
            const sel = st.id === stageId;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => pickStage(st.id)}
                className={`rounded-xl text-left border transition-all duration-300 ${
                  compact ? "p-2.5" : "rounded-2xl p-4"
                } ${
                  sel
                    ? st.locked
                      ? "bg-vermilion text-white border-vermilion -translate-y-0.5 shadow-lg"
                      : "bg-lime text-carbon border-lime -translate-y-0.5 shadow-lg"
                    : "bg-carbon-card text-white border-white/10 hover:border-lime/50 hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] opacity-75">0{idx + 1}</span>
                  {sel && (
                    st.locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />
                  )}
                </div>
                <span className="block text-sm font-bold mt-1">{st.step}</span>
                <span className={`block font-mono text-[10px] mt-0.5 ${sel ? "opacity-80" : "text-white/50"}`}>
                  {st.date}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

