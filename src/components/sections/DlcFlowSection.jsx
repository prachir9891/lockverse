import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { KeyGlyph } from "../BrandMark";

const STEPS = [
  {
    num: "01",
    title: "IMEI Register",
    caption: "Bind phone IMEI before checkout.",
    detail: "Links straight to Google Device Lock Controller.",
    icon: (
      <svg viewBox="0 0 64 48" className="w-14 h-10">
        <rect x="6" y="8" width="52" height="32" rx="6" fill="#DBEAFE" />
        <path d="M16 16h3v16h-3zm6 0h2v16h-2zm5 0h5v16h-5zm8 0h2v16h-2zm5 0h4v16h-4zm7 0h3v16h-3z" fill="#172554" />
        <path d="M12 24h40" stroke="#2563EB" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    num: "02",
    title: "Auto-Provision",
    caption: "Phone pulls EMI policy at setup.",
    detail: "Zero manual APK sideloading at the counter.",
    icon: (
      <svg viewBox="0 0 64 48" className="w-14 h-10">
        <rect x="20" y="4" width="24" height="40" rx="5" fill="#172554" />
        <path d="M32 16v12m-4-4 4 4 4-4" stroke="#C9F31D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    )
  },
  {
    num: "03",
    title: "EMI Guard",
    caption: "Limits apply if EMI is missed.",
    detail: "Emergency SOS & shop calls remain reachable.",
    icon: (
      <svg viewBox="0 0 64 48" className="w-14 h-10">
        <path d="M32 6 50 13v12c0 10-7.5 17-18 20-10.5-3-18-10-18-20V13L32 6Z" fill="#172554" />
        <circle cx="32" cy="24" r="5" fill="#2563EB" />
      </svg>
    )
  },
  {
    num: "04",
    title: "Final Release",
    caption: "All limits clear after final EMI.",
    detail: "One-click unlock restores retail ownership.",
    icon: (
      <svg viewBox="0 0 64 48" className="w-14 h-10">
        <circle cx="32" cy="24" r="16" fill="#C9F31D" />
        <path d="m25 24 5 5 9-10" fill="none" stroke="#172554" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }
];

export function DlcFlowSection({ onOpenContact }) {
  const [active, setActive] = useState("01");
  const current = STEPS.find((s) => s.num === active) || STEPS[0];

  return (
    <section id="google-dlc" className="py-16 lg:py-24 bg-white border-b border-stoneLine scroll-mt-20">
      <div className="bento-gut">
        <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                Google DLC Keys
              </span>
              <h2 className="mt-2 text-[clamp(30px,4vw,50px)] font-bold leading-none text-carbon">
                Lock and release with Google’s native system.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/devices/dlc"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-alabaster border border-stoneLine px-4 text-sm font-bold text-carbon hover:border-carbon transition"
              >
                <span>Open Google DLC Page</span>
                <ArrowUpRight className="w-4 h-4 text-cobalt" />
              </Link>
              <button
                type="button"
                onClick={() => onOpenContact("Google DLC")}
                className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                <KeyGlyph className="w-4 h-4" />
                <span>Get DLC Keys</span>
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((st) => {
              const sel = st.num === active;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setActive(st.num)}
                  className={`rounded-2xl p-5 text-left border transition flex flex-col justify-between gap-5 ${
                    sel
                      ? "bg-carbon text-white border-carbon shadow-carbon -translate-y-0.5"
                      : "bg-alabaster text-carbon border-stoneLine hover:border-carbon"
                  }`}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className={sel ? "rounded-xl bg-white p-1.5" : ""}>{st.icon}</div>
                    <span className={`font-mono text-xs font-bold ${sel ? "text-lime" : "text-carbon/40"}`}>
                      {st.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{st.title}</h3>
                    <p className={`mt-1 text-xs ${sel ? "text-white/70" : "text-carbon/65"}`}>
                      {st.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-7 rounded-2xl bg-cobalt-soft border border-cobalt/20 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-bold uppercase text-cobalt">
              Stage {current.num}
            </span>
            <span className="text-sm font-bold text-carbon">{current.detail}</span>
          </div>
      </div>
    </section>
  );
}
