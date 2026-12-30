import { useState } from "react";
import {
  Lock,
  Unlock,
  PhoneCall,
  PhoneOff,
  ArrowDown,
  Smartphone,
  Tv,
  Zap,
  CreditCard,
  Camera,
  MessageSquare,
  CheckCircle2
} from "lucide-react";
import { KeyGlyph } from "../BrandMark";
import { SmartTvSimulator } from "../SmartTvSimulator";
import { EvScooterSimulator } from "../EvScooterSimulator";

const PHONE_APPS = [
  { id: "pay", label: "UPI Pay", icon: CreditCard },
  { id: "call", label: "Support", icon: PhoneCall },
  { id: "msg", label: "Notices", icon: MessageSquare },
  { id: "cam", label: "QR", icon: Camera }
];

export function HeroBento({ onOpenContact }) {
  const [deviceTab, setDeviceTab] = useState("phone");
  const [emiState, setEmiState] = useState("paid");
  const [inCall, setInCall] = useState(false);
  const [toast, setToast] = useState("");

  const isLocked = emiState === "overdue";

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const changeEmi = (next) => {
    setEmiState(next);
    setInCall(false);
    setToast("");
  };

  return (
    <section className="py-5 lg:py-7 dot-grid flex items-stretch border-b border-stoneLine">
      <div className="bento-gut grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-6 lg:gap-10 items-center">
        {/* Left Clean Hero Content (no outer card) */}
        <div className="py-2 sm:py-3 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              <span className="h-2 w-2 rounded-full bg-lime border border-carbon" />
              EMI Asset OS · 5 Platforms
            </span>
            <span className="font-mono text-xs font-bold text-carbon/55">
              Android · iOS · TV · EV · DLC
            </span>
          </div>

          <div className="my-auto py-1">
            <h1 className="text-[clamp(34px,4.2vw,58px)] font-bold leading-[1.03] text-carbon max-w-[12em]">
              Lock financed assets. Zero guesswork.
            </h1>

            <p className="mt-4 max-w-lg text-sm sm:text-base lg:text-lg text-carbon/70 leading-relaxed">
              Remind on time, lock on missed EMI, and unlock on payment across phones, TVs, and EV scooters.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenContact("Android Keys")}
                className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold transition active:translate-y-px"
              >
                <KeyGlyph className="w-5 h-5" />
                <span>Start Issuing Keys</span>
              </button>

              <a
                href="#device-lab"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-cobalt-soft border border-cobalt/20 px-5 text-sm font-bold text-cobalt hover:bg-cobalt hover:text-white transition"
              >
                <span>Open Device Lab</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Clean Telemetry Strip */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3.5 pt-4 border-t border-stoneLine">
            {[
              { v: "0.8s", l: "Cloud Lock" },
              { v: "30s", l: "QR Enroll" },
              { v: "0 km/h", l: "EV Safe-Lock" }
            ].map((stat) => (
              <div key={stat.l} className="rounded-2xl bg-white px-3 sm:px-4 py-2.5 border border-stoneLine">
                <span className="block font-mono text-lg sm:text-2xl font-bold text-cobalt">
                  {stat.v}
                </span>
                <span className="block text-[11px] sm:text-xs font-bold text-carbon/65 mt-0.5">{stat.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Compact Interactive Multi-Device Workbench */}
        <div className="rounded-[24px] border border-cobalt/35 bg-carbon p-4 sm:p-5 text-white shadow-bento flex flex-col justify-between dot-grid-dark">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-carbon-card p-1 border border-white/10">
              {[
                { id: "phone", label: "Phone", icon: Smartphone },
                { id: "tv", label: "TV", icon: Tv },
                { id: "ev", label: "EV", icon: Zap }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setDeviceTab(tab.id);
                      setInCall(false);
                      setToast("");
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      deviceTab === tab.id ? "bg-lime text-carbon" : "text-white/70 hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-xl bg-carbon-card p-1 border border-white/10">
              <button
                type="button"
                onClick={() => changeEmi("paid")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  emiState === "paid" ? "bg-lime text-carbon" : "text-white/70 hover:text-white"
                }`}
              >
                Paid
              </button>
              <button
                type="button"
                onClick={() => changeEmi("overdue")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  emiState === "overdue" ? "bg-cobalt text-white" : "text-white/70 hover:text-white"
                }`}
              >
                Overdue
              </button>
            </div>
          </div>

          {/* Device Stage */}
          <div className="my-auto py-3 flex items-center justify-center">
            {deviceTab === "phone" && (
              <div className="w-[205px] sm:w-[224px] max-w-full aspect-[1/1.76] rounded-[32px] border-[5px] sm:border-[6px] border-carbon-soft bg-[#0E183A] p-2.5 sm:p-3 flex flex-col justify-between shadow-2xl">
                <div className="flex items-center justify-between font-mono text-[10px] text-white/70 px-1">
                  <span>10:41</span>
                  <span className="h-3 w-12 rounded-full bg-carbon-card" />
                  <span>5G</span>
                </div>

                {inCall ? (
                  <div className="my-auto rounded-2xl border border-cobalt-bright/50 bg-carbon-card p-3.5 text-center">
                    <PhoneCall className="w-6 h-6 text-lime mx-auto animate-pulse" />
                    <p className="mt-1.5 text-xs font-bold">Calling Shop Desk</p>
                    <p className="font-mono text-[10px] text-white/60">+91 88826 53043</p>
                    <button
                      type="button"
                      onClick={() => setInCall(false)}
                      className="btn-carbon mt-3 w-full rounded-xl py-1.5 text-[11px] font-bold inline-flex items-center justify-center gap-1"
                    >
                      <PhoneOff className="w-3.5 h-3.5 text-vermilion-soft" />
                      <span>End Call</span>
                    </button>
                  </div>
                ) : isLocked ? (
                  <div className="my-auto rounded-2xl border border-cobalt-bright/60 bg-cobalt-dark/40 p-3.5 text-center">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-lime">
                      <Lock className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold">Device Locked</p>
                    <p className="mt-0.5 text-[11px] text-white/70">Pay EMI to unlock.</p>
                    <div className="mt-3 space-y-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          changeEmi("paid");
                          flash("EMI Settled · Unlocked");
                        }}
                        className="btn-carbon w-full rounded-xl py-1.5 text-[11px] font-bold border-lime/40"
                      >
                        Pay EMI Now
                      </button>
                      <button
                        type="button"
                        onClick={() => setInCall(true)}
                        className="w-full rounded-xl bg-carbon py-1.5 text-[10px] font-bold text-white/80 hover:text-white border border-white/10"
                      >
                        SOS &amp; Shop Call
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="my-auto space-y-2.5">
                    <div className="rounded-2xl border border-lime/35 bg-carbon-card p-3.5 text-center">
                      <Unlock className="w-5 h-5 text-lime mx-auto mb-1" />
                      <p className="text-xs font-bold">EMI Active · Unlocked</p>
                      <p className="font-mono text-[10px] text-cobalt-bright mt-0.5">Next: 05 Feb 2027</p>
                    </div>
                    {toast && (
                      <div className="flex items-center justify-center gap-1 rounded-xl bg-lime/15 border border-lime/30 py-1 px-2 text-[10px] font-bold text-lime">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{toast}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-4 gap-1.5">
                      {PHONE_APPS.map((app) => {
                        const Icon = app.icon;
                        return (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => {
                              if (app.id === "call") setInCall(true);
                              else flash(`${app.label} Verified`);
                            }}
                            title={app.label}
                            className="aspect-square rounded-xl bg-cobalt/25 border border-cobalt/40 flex items-center justify-center text-lime hover:bg-lime hover:text-carbon transition"
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mx-auto h-1 w-16 rounded-full bg-white/25" />
              </div>
            )}

            {deviceTab === "tv" && (
              <div className="w-full max-w-md">
                <SmartTvSimulator
                  compact
                  mode={isLocked ? "locked" : "unlocked"}
                  onModeChange={(next) => {
                    if (next === "unlocked") {
                      changeEmi("paid");
                      flash("TV Unlocked");
                    }
                  }}
                />
              </div>
            )}

            {deviceTab === "ev" && (
              <div className="w-full max-w-md">
                <EvScooterSimulator
                  compact
                  status={isLocked ? "overdue" : "paid"}
                  onStatusChange={(next) => {
                    if (next === "paid") {
                      changeEmi("paid");
                      flash("EV Ignition Unlocked");
                    }
                  }}
                />
              </div>
            )}
          </div>

          <p className="text-center font-mono text-[10px] text-white/55">
            Tap inside the frame to test live EMI states
          </p>
        </div>
      </div>
    </section>
  );
}
