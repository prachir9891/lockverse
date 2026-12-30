import { useEffect, useState } from "react";
import {
  Barcode,
  CheckCircle2,
  CloudDownload,
  Lock,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Unlock
} from "lucide-react";

const DLC_STAGES = [
  {
    id: "imei",
    num: "01",
    step: "IMEI Register",
    badge: "Pre-Sale Bind",
    title: "IMEI Bound to DLC",
    body: "356938035643809 linked to Google Device Lock Controller before checkout."
  },
  {
    id: "provision",
    num: "02",
    step: "Auto-Provision",
    badge: "Zero Sideload",
    title: "Native Policy Pulled",
    body: "Phone pulls EMI policy automatically during Android setup—zero APK install."
  },
  {
    id: "guard",
    num: "03",
    step: "EMI Guard",
    badge: "Native Lock",
    title: "Device Locked by DLC",
    body: "OS-level restrictions apply on missed EMI while SOS & shop call stay open."
  },
  {
    id: "release",
    num: "04",
    step: "Final Release",
    badge: "Loan Closed",
    title: "Retail Mode Restored",
    body: "All financing policies clear permanently after the final installment."
  }
];

export function DlcSimulator() {
  const [stageId, setStageId] = useState("imei");
  const [autoCycle, setAutoCycle] = useState(true);

  const stageIdx = DLC_STAGES.findIndex((s) => s.id === stageId);
  const active = DLC_STAGES[stageIdx] || DLC_STAGES[0];

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setStageId((prev) => {
        const idx = DLC_STAGES.findIndex((s) => s.id === prev);
        return DLC_STAGES[(idx + 1) % DLC_STAGES.length].id;
      });
    }, 3400);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const selectStage = (id) => {
    setAutoCycle(false);
    setStageId(id);
  };

  const isLocked = active.id === "guard";

  return (
    <div className="stage-enter grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-lime">
            Google DLC Pipeline
          </span>
          <button
            type="button"
            onClick={() => setAutoCycle((a) => !a)}
            className="rounded-lg bg-carbon-card border border-white/15 px-2.5 py-1 font-mono text-[10px] font-bold text-lime hover:border-lime transition"
          >
            {autoCycle ? "Auto Flow: ON" : "Manual Mode"}
          </button>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-carbon-card">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isLocked ? "bg-vermilion-soft" : "bg-lime"
            }`}
            style={{ width: `${((stageIdx + 1) / DLC_STAGES.length) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {DLC_STAGES.map((st) => {
            const sel = st.id === stageId;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => selectStage(st.id)}
                className={`rounded-2xl p-4 text-left border transition-all duration-300 ${
                  sel
                    ? st.id === "guard"
                      ? "bg-vermilion text-white border-vermilion -translate-y-0.5 shadow-lg"
                      : "bg-lime text-carbon border-lime -translate-y-0.5 shadow-lg"
                    : "bg-carbon-card text-white border-white/10 hover:border-lime/50 hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] opacity-75">{st.num}</span>
                  {sel && (
                    <span className="h-2 w-2 rounded-full bg-current animate-ping" />
                  )}
                </div>
                <span className="block text-sm font-bold mt-1">{st.step}</span>
                <span className={`block font-mono text-[10px] mt-0.5 ${sel ? "opacity-80" : "text-white/50"}`}>
                  {st.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative w-[252px] aspect-[1/1.94] rounded-[36px] border-[7px] border-carbon-soft bg-[#09122E] p-3.5 flex flex-col justify-between shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-cobalt-bright/20 to-transparent scan-sweep" />

          <div className="relative z-10 flex justify-between items-center font-mono text-[10px] text-white/70">
            <span>GOOGLE DLC</span>
            <span className="text-lime">{active.num}/04</span>
          </div>

          <div key={active.id} className="stage-enter relative z-10 my-auto space-y-3">
            {active.id === "imei" && (
              <div className="rounded-xl bg-carbon-card border border-cobalt-bright/40 p-3 text-center space-y-2 relative overflow-hidden">
                <Barcode className="w-10 h-10 text-lime mx-auto" />
                <p className="font-mono text-[10px] text-cobalt-bright tracking-wider">
                  IMEI · 356938035643809
                </p>
              </div>
            )}

            {active.id === "provision" && (
              <div className="rounded-xl bg-carbon-card border border-lime/40 p-3 text-center space-y-2">
                <CloudDownload className="w-8 h-8 text-lime mx-auto animate-bounce" />
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-carbon">
                  <div className="h-full w-4/5 rounded-full bg-lime animate-pulse" />
                </div>
              </div>
            )}

            {active.id === "release" && (
              <div className="h-20 rounded-xl bg-carbon-card border border-lime/40 flex items-center justify-center relative">
                <span className="beacon-ring absolute h-12 w-12 rounded-full bg-lime/30" />
                <Sparkles className="relative w-7 h-7 text-lime" />
              </div>
            )}

            <div
              className={`rounded-2xl border p-4 transition-all duration-300 ${
                isLocked
                  ? "border-vermilion bg-vermilion/15"
                  : "border-white/15 bg-carbon-card"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase text-lime">{active.badge}</span>
                {isLocked ? (
                  <Lock className="h-3.5 w-3.5 text-vermilion-soft animate-pulse" />
                ) : active.id === "release" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-lime" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-cobalt-bright" />
                )}
              </div>

              <p className="mt-1.5 text-base font-bold text-white">{active.title}</p>
              <p className="mt-1 text-xs text-white/75">{active.body}</p>

              {isLocked && (
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={() => selectStage("release")}
                    className="w-full rounded-xl bg-lime py-2 text-[11px] font-extrabold text-carbon hover:bg-lime-deep transition inline-flex items-center justify-center gap-1"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    <span>Settle &amp; Release</span>
                  </button>
                  <div className="flex items-center justify-center gap-1 font-mono text-[9px] text-white/65">
                    <PhoneCall className="h-2.5 w-2.5 text-lime" />
                    <span>Emergency SOS Active</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 mx-auto h-1 w-16 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}
