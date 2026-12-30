import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { FALLBACK_FAQS, PAGE_FAQS } from "../lib/data";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";
import { KeyGlyph } from "../components/BrandMark";

const TOPIC_GROUPS = [
  { id: "all", label: "All Topics" },
  { id: "about", label: "Dealers & NBFCs" },
  { id: "pricing", label: "Pricing & Keys" },
  { id: "services", label: "White-Label & Apps" },
  { id: "legal", label: "Privacy & Compliance" }
];

export function FaqPage({ onOpenContact, onSelectPlatform }) {
  const [apiFaqs, setApiFaqs] = useState(FALLBACK_FAQS);
  const [topic, setTopic] = useState("all");

  useEffect(() => {
    let active = true;
    api
      .getFaqs()
      .then((res) => {
        if (active && res?.data?.length) setApiFaqs(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const displayedFaqs =
    topic === "all"
      ? apiFaqs
      : PAGE_FAQS[topic] || apiFaqs;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="py-12 lg:py-16 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
                Help Center
              </span>
              <h1 className="mt-3 text-[clamp(34px,4.2vw,54px)] font-bold leading-[1.03] text-carbon">
                Frequently Asked Questions
              </h1>
              <p className="mt-3 max-w-xl text-base text-carbon/70">
                Browse answers on QR enrollment, Android/iOS/TV/EV locking, key billing, and compliance.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact("Live Demo")}
              className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              <KeyGlyph className="w-4 h-4" />
              <span>Talk to Support</span>
            </button>
          </div>

          <div className="bento-gut mt-8">
            <div className="inline-flex flex-wrap rounded-2xl bg-carbon p-1.5 gap-1">
              {TOPIC_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setTopic(g.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    topic === g.id ? "bg-lime text-carbon" : "text-white/75 hover:text-white"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          key={topic}
          faqs={displayedFaqs}
          onOpenContact={onOpenContact}
          badge={TOPIC_GROUPS.find((g) => g.id === topic)?.label || "FAQ"}
          title="Answers for your team."
          subtitle="Select any question to expand details or reach out to our onboarding desk."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
