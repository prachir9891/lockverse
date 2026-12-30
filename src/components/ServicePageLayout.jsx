import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { KeyGlyph } from "./BrandMark";
import { FaqSection } from "./sections/FaqSection";
import { Footer } from "./Footer";
import { PAGE_FAQS } from "../lib/data";

const SERVICE_LINKS = [
  { key: "white-label", label: "White-Label Suite" },
  { key: "android", label: "Android APK" },
  { key: "iphone", label: "Apple MDM" },
  { key: "tv", label: "Smart TV OS" },
  { key: "ev", label: "EV IoT" }
];

export function ServicePageLayout({
  activeKey,
  badge,
  title,
  summary,
  icon: Icon,
  customer,
  admin,
  bullets,
  visual,
  onOpenContact,
  onSelectPlatform
}) {
  const [mode, setMode] = useState("customer");
  const rows = mode === "customer" ? customer : admin;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="py-10 lg:py-14">
          <div className="bento-gut space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon hover:text-vermilion"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <div className="flex flex-wrap gap-1.5">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.key}
                    to={`/services/${item.key}`}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      item.key === activeKey
                        ? "bg-carbon text-lime"
                        : "bg-white border border-stoneLine text-carbon hover:border-carbon"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-center pt-2">
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                    {badge}
                  </span>
                  <h1 className="mt-2 text-[clamp(28px,3.4vw,44px)] font-bold leading-[1.05] text-carbon">
                    {title}
                  </h1>
                  <p className="mt-2.5 text-sm sm:text-base text-carbon/70">{summary}</p>

                  <div className="mt-5 space-y-2">
                    {bullets.map((b) => (
                      <div
                        key={b}
                        className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine px-4 py-3 text-xs sm:text-sm font-bold text-carbon"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cobalt shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContact("White-Label")}
                  className="btn-carbon w-fit inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
                >
                  <KeyGlyph className="w-4 h-4" />
                  <span>Request Custom Build</span>
                </button>
              </div>

              <div className="rounded-3xl bg-carbon p-5 sm:p-6 text-white flex flex-col justify-between gap-4 shadow-bento border border-cobalt/30">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime text-carbon">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                        Live Architecture
                      </span>
                    </div>
                    <div className="inline-flex rounded-xl bg-carbon-card p-1 border border-white/10">
                      <button
                        type="button"
                        onClick={() => setMode("customer")}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          mode === "customer" ? "bg-lime text-carbon" : "text-white/70"
                        }`}
                      >
                        Customer
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode("admin")}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          mode === "admin" ? "bg-lime text-carbon" : "text-white/70"
                        }`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {rows.map((r) => (
                      <div
                        key={r.k}
                        className="rounded-xl bg-carbon-card px-3 py-2.5 border border-white/10"
                      >
                        <span className="block font-mono text-[10px] text-white/55 uppercase">{r.k}</span>
                        <span className="mt-0.5 block text-xs font-bold text-white">{r.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B132B]/70 p-3.5 sm:p-4">
                  {visual}
                </div>
              </div>
            </div>
          </div>
        </div>

        <FaqSection
          faqs={PAGE_FAQS.services}
          onOpenContact={onOpenContact}
          badge="Service FAQ"
          title="White-Label & OS questions."
          subtitle="Answers on custom APK builds, ABM supervision, Smart TV locks, and EV telematics."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
