import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { KeyGlyph } from "./BrandMark";
import { FaqSection } from "./sections/FaqSection";
import { Footer } from "./Footer";

export function DevicePageLayout({
  num,
  total = "05",
  tag,
  name,
  product,
  price,
  icon: Icon,
  headline,
  summary,
  bullets,
  steps,
  faqs,
  prevPage,
  nextPage,
  simulator,
  onOpenContact,
  onSelectPlatform
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="py-10 lg:py-14 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon hover:text-cobalt transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>

              <span className="inline-flex items-center gap-2 rounded-full bg-carbon px-4 py-1.5 font-mono text-xs font-bold text-lime">
                <span>
                  {num} / {total}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-white">{name}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-10 items-center">
              <div className="space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
                    <Icon className="w-3.5 h-3.5" />
                    <span>
                      {num} · {tag}
                    </span>
                  </span>
                  <h1 className="mt-3 text-[clamp(32px,3.8vw,50px)] font-bold leading-[1.03] text-carbon">
                    {name}
                  </h1>
                  <p className="mt-2 text-lg font-bold text-cobalt">{headline}</p>
                  <p className="mt-3 text-sm sm:text-base text-carbon/70 leading-relaxed">
                    {summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {bullets.map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine px-4 py-3 text-sm font-bold text-carbon"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cobalt shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenContact(product)}
                    className="btn-carbon inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold"
                  >
                    <KeyGlyph className="w-5 h-5" />
                    <span>
                      Get {name} ({price})
                    </span>
                  </button>
                  <Link
                    to="/pricing"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-white border border-stoneLine px-4 text-sm font-bold text-carbon hover:border-carbon transition"
                  >
                    <span>View Key Packs</span>
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] sm:rounded-[28px] bg-carbon p-4 sm:p-7 text-white shadow-bento min-h-[400px] sm:min-h-[480px] flex flex-col justify-center">
                {simulator}
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Workflow Content for This Device */}
        <section className="py-12 lg:py-16 bg-white border-b border-stoneLine">
          <div className="bento-gut space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                  Step-by-Step Workflow
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-carbon">
                  How {name} works from sale to final unlock.
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-cobalt">
                4 Steps · {tag}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((st, idx) => {
                const active = idx === activeStepIdx;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`rounded-2xl p-5 text-left border transition-all duration-300 flex flex-col justify-between gap-4 ${
                      active
                        ? "bg-carbon text-white border-carbon shadow-carbon -translate-y-0.5"
                        : "bg-alabaster text-carbon border-stoneLine hover:border-carbon"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                          active ? "bg-lime text-carbon" : "bg-sand text-carbon"
                        }`}
                      >
                        {st.step}
                      </span>
                      <span className={`font-mono text-xs font-bold ${active ? "text-lime" : "text-carbon/35"}`}>
                        0{idx + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold">{st.title}</h3>
                      <p className={`mt-1.5 text-xs leading-relaxed ${active ? "text-white/75" : "text-carbon/65"}`}>
                        {st.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-stoneLine">
              <Link
                to={prevPage.to}
                className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-xl bg-alabaster border border-stoneLine px-4 py-2.5 text-xs font-bold text-carbon hover:border-carbon transition"
              >
                <ArrowLeft className="w-4 h-4 text-cobalt" />
                <span>Previous: {prevPage.label}</span>
              </Link>
              <Link
                to={nextPage.to}
                className="inline-flex items-center justify-center sm:justify-end gap-2 rounded-xl bg-carbon px-4 py-2.5 text-xs font-bold text-lime hover:bg-carbon-card transition"
              >
                <span>Next: {nextPage.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <FaqSection
          faqs={faqs}
          onOpenContact={onOpenContact}
          badge={`${name} FAQ`}
          title={`Questions about ${name}.`}
          subtitle="Clear answers on enrollment, locking rules, and settlement release."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
