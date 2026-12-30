import { useState } from "react";
import { Link } from "react-router-dom";
import {
  QrCode,
  BellRing,
  Lock,
  Unlock,
  ArrowRight,
  ShieldCheck,
  Layers,
  Activity,
  Smartphone,
  Tv,
  Zap,
  CheckCircle2
} from "lucide-react";
import { KeyGlyph, LockverseLogo } from "../components/BrandMark";
import { GuideVisual } from "../components/GuideVisual";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";
import { PAGE_FAQS } from "../lib/data";

const ROLES = {
  shops: {
    label: "Mobile Shops",
    title: "Turn credit sales into reliable monthly cashflow.",
    desc: "Enroll phones in 30 seconds at your billing counter, send automatic UPI reminders, and recover overdue EMIs without awkward follow-up calls.",
    cards: [
      { step: "Enroll", val: "30s Counter QR" },
      { step: "Remind", val: "T-3 Day Banner" },
      { step: "Recover", val: "UPI Instant Unlock" }
    ]
  },
  distributors: {
    label: "Distributors",
    title: "Distribute key packs across 500+ sub-dealers cleanly.",
    desc: "Allocate key wallets across regions, track shop-level collection health in real time, and support smartphones, Smart TVs, and EV scooters.",
    cards: [
      { step: "Allocate", val: "1-Click Pool Split" },
      { step: "Monitor", val: "Live Overdue Rate" },
      { step: "Scale", val: "5 Device Types" }
    ]
  },
  nbfcs: {
    label: "NBFCs & Finance",
    title: "Sync loan repayment ledgers straight to device status.",
    desc: "Connect your LMS or ERP through webhooks so due alerts, grace-period locks, and final NOC releases happen automatically with full audit logs.",
    cards: [
      { step: "Webhooks", val: "ERP Auto-Lock" },
      { step: "Compliance", val: "SOS Always Open" },
      { step: "Release", val: "Auto-Unlock on Close" }
    ]
  }
};

const LIFECYCLE = [
  {
    num: "01",
    title: "Enroll at Sale",
    desc: "Bind IMEI or scan QR in 30 seconds.",
    detail: "Customer accepts EMI terms at the counter and the device binds cleanly to your dealer portal.",
    visualSlug: "google-dlc-vs-enterprise-keys",
    icon: QrCode
  },
  {
    num: "02",
    title: "Auto-Remind",
    desc: "On-screen prompts before due date.",
    detail: "Polite pre-due banners with a 1-tap UPI payment link settle most installments early.",
    visualSlug: "visual-emi-reminders-cut-defaults",
    icon: BellRing
  },
  {
    num: "03",
    title: "Lock on Default",
    desc: "Pause access while SOS stays active.",
    detail: "Overdue devices restrict apps or stream access safely (0 km/h on EVs) while emergency calls stay open.",
    visualSlug: "park-safe-ev-immobilization",
    icon: Lock
  },
  {
    num: "04",
    title: "Release Forever",
    desc: "Remove all limits on final settlement.",
    detail: "Once the final EMI clears, one click restores standard retail ownership permanently.",
    visualSlug: "iphone-abm-supervision-guide",
    icon: Unlock
  }
];

const METRICS = [
  { val: "-68%", label: "Fewer Late EMIs", sub: "With pre-due UPI reminders" },
  { val: "0.8s", label: "Cloud Sync", sub: "Instant lock & unlock speed" },
  { val: "30s", label: "QR Enrollment", sub: "Fast shop counter setup" },
  { val: "0 km/h", label: "EV Safe-Lock", sub: "Never locks while riding" }
];

const PILLARS = [
  {
    icon: Layers,
    title: "Multi-Tier Dealer Hierarchy",
    body: "Manage Admins, Distributors, and Retail Shops from one dashboard with instant key transfers and live balance logs."
  },
  {
    icon: ShieldCheck,
    title: "Compliance & SOS Built In",
    body: "Emergency SOS dialing, shop helpline calls, and written customer consent workflows stay protected on every locked device."
  },
  {
    icon: Activity,
    title: "Real-Time Telemetry & Alerts",
    body: "Monitor SIM swap events, GPS pings, battery state of charge on EVs, and payment webhook confirmations in real time."
  }
];

const PLATFORMS = [
  { to: "/devices/android", label: "01 · Android Keys", icon: Smartphone },
  { to: "/devices/iphone", label: "02 · iPhone MDM", icon: Smartphone },
  { to: "/devices/tv", label: "03 · Android TV", icon: Tv },
  { to: "/devices/ev", label: "04 · EV Scooter", icon: Zap },
  { to: "/devices/dlc", label: "05 · Google DLC", icon: ShieldCheck }
];

export function AboutPage({ onOpenContact, onSelectPlatform }) {
  const [role, setRole] = useState("shops");
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const current = ROLES[role];
  const activeStage = LIFECYCLE[activeStageIdx] || LIFECYCLE[0];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Hero Role-Based Story + Ecosystem Image */}
        <section className="py-12 lg:py-16 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
                  About Lockverse
                </span>
                <h1 className="mt-3 text-[clamp(30px,3.8vw,50px)] font-bold leading-[1.04] text-carbon">
                  {current.title}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-carbon/70 leading-relaxed max-w-xl">
                  {current.desc}
                </p>

                <div className="mt-5 inline-flex flex-wrap gap-1.5 rounded-2xl bg-carbon p-1.5">
                  {Object.entries(ROLES).map(([k, v]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setRole(k)}
                      className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                        role === k ? "bg-lime text-carbon" : "text-white/75 hover:text-white"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {current.cards.map((c) => (
                    <div key={c.step} className="rounded-2xl bg-sand border border-stoneLine p-3.5">
                      <span className="block font-mono text-[10px] font-bold uppercase text-cobalt">
                        {c.step}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm font-bold text-carbon">{c.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact("Live Demo")}
                  className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
                >
                  <KeyGlyph className="w-4 h-4" />
                  <span>Book Demo</span>
                </button>
                <Link
                  to="/devices/android"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-white border border-stoneLine px-5 text-sm font-bold text-carbon hover:border-carbon transition"
                >
                  <span>Explore Device Simulators</span>
                  <ArrowRight className="w-4 h-4 text-cobalt" />
                </Link>
              </div>
            </div>

            {/* Ecosystem Image Bento Card */}
            <div className="relative overflow-hidden rounded-[28px] border border-carbon/20 bg-carbon shadow-bento">
              <img
                src="/images/ecosystem.jpg"
                alt="Lockverse smartphone, Smart TV, and EV scooter protection ecosystem"
                className="h-[340px] sm:h-[380px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon via-carbon/25 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-carbon/85 backdrop-blur-md px-4 py-3">
                <LockverseLogo darkText={false} compact />
                <span className="rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-carbon">
                  5 Connected Platforms
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section className="py-10 bg-carbon text-white border-b border-cobalt/35 dot-grid-dark">
          <div className="bento-gut grid grid-cols-2 lg:grid-cols-4 gap-4">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-carbon-card/85 p-5"
              >
                <span className="font-mono text-2xl sm:text-3xl font-bold text-lime">{m.val}</span>
                <p className="mt-1 text-sm font-bold text-white">{m.label}</p>
                <p className="mt-0.5 text-xs text-white/60">{m.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How Lockverse Architecture Works (White-Label Image + 3 Pillars) */}
        <section className="py-12 lg:py-16 bg-white border-b border-stoneLine">
          <div className="bento-gut grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">
            <div className="relative overflow-hidden rounded-[28px] border border-stoneLine bg-sand shadow-bento">
              <img
                src="/images/whitelabel.jpg"
                alt="Lockverse dealer tablet dashboard and customer devices"
                className="h-[300px] sm:h-[340px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon/85 via-transparent to-transparent" />
              <div className="absolute left-4 right-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                    Dealer Panel + Device Agent
                  </span>
                  <p className="text-sm font-bold">Real-time control across your entire fleet</p>
                </div>
                <Link
                  to="/services/white-label"
                  className="rounded-xl bg-lime px-3.5 py-2 text-xs font-extrabold text-carbon hover:bg-lime-deep transition"
                >
                  View Suite
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                  Built for Credit Retailers
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-carbon leading-tight">
                  Why shops and NBFCs run on Lockverse.
                </h2>
                <p className="mt-2 text-sm text-carbon/70 leading-relaxed">
                  Instead of chasing late installments manually, Lockverse automates polite reminders, enforces safe lock rules only when overdue, and restores full access the moment payment settles.
                </p>
              </div>

              <div className="space-y-3">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-stoneLine bg-alabaster p-4 flex items-start gap-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-carbon text-lime">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-carbon">{pillar.title}</h3>
                        <p className="mt-0.5 text-xs text-carbon/70 leading-relaxed">{pillar.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 4-Step Asset Lifecycle + Visual Preview */}
        <section className="py-12 lg:py-16 bg-sand/60 border-b border-stoneLine">
          <div className="bento-gut space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                  Step-by-Step Lifecycle
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-carbon">
                  4-Step Asset Lifecycle
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-carbon/60">
                Tap any step to preview workflow
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LIFECYCLE.map((l, idx) => {
                const Icon = l.icon;
                const active = idx === activeStageIdx;
                return (
                  <button
                    key={l.num}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`rounded-2xl p-5 text-left border transition-all duration-300 flex flex-col justify-between gap-4 ${
                      active
                        ? "bg-carbon text-white border-carbon shadow-carbon -translate-y-0.5"
                        : "bg-white text-carbon border-stoneLine hover:border-carbon"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          active ? "bg-lime text-carbon" : "bg-carbon text-lime"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className={`font-mono text-xs font-bold ${active ? "text-lime" : "text-carbon/40"}`}>
                        {l.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold">{l.title}</h3>
                      <p className={`mt-1 text-xs ${active ? "text-white/75" : "text-carbon/65"}`}>
                        {l.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Lifecycle Visual & Explanation Card */}
            <div className="rounded-3xl border border-stoneLine bg-white p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-6 items-center shadow-sm">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[10px] font-bold uppercase text-cobalt">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    Stage {activeStage.num} · {activeStage.title}
                  </span>
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-carbon">{activeStage.desc}</h3>
                <p className="text-sm text-carbon/70 leading-relaxed">{activeStage.detail}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {PLATFORMS.map((p) => {
                    const PIcon = p.icon;
                    return (
                      <Link
                        key={p.to}
                        to={p.to}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-stoneLine bg-alabaster px-3 py-1.5 text-xs font-bold text-carbon hover:border-carbon transition"
                      >
                        <PIcon className="w-3.5 h-3.5 text-cobalt" />
                        <span>{p.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <GuideVisual slug={activeStage.visualSlug} compact />
            </div>
          </div>
        </section>

        <FaqSection
          faqs={PAGE_FAQS.about}
          onOpenContact={onOpenContact}
          badge="About FAQ"
          title="How Lockverse works for teams."
          subtitle="Common questions from mobile shops, distributors, and NBFC partners."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
