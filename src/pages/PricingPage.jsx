import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { FALLBACK_PLANS, PAGE_FAQS } from "../lib/data";
import { PricingMatrixSection } from "../components/sections/PricingMatrixSection";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";

export function PricingPage({ onOpenContact, onSelectPlatform }) {
  const [plans, setPlans] = useState(FALLBACK_PLANS);

  useEffect(() => {
    let active = true;
    api
      .getPlans()
      .then((res) => {
        if (active && res?.data?.length) setPlans(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="pt-12 pb-2 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut pb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              Key Packs &amp; Volume Rates
            </span>
            <h1 className="mt-3 text-[clamp(34px,4.2vw,54px)] font-bold leading-[1.03] text-carbon">
              Simple key packs built for every fleet size.
            </h1>
            <p className="mt-3 max-w-2xl text-base text-carbon/70">
              Start with 50 keys or scale to 1,000+ keys with instant dealer transfers, automated reminders, and 0.8s cloud unlock.
            </p>
          </div>
        </section>

        <PricingMatrixSection plans={plans} onOpenContact={onOpenContact} />

        <FaqSection
          faqs={PAGE_FAQS.pricing}
          onOpenContact={onOpenContact}
          badge="Pricing FAQ"
          title="Key packs & billing questions."
          subtitle="Clear answers on pack discounts, key validity, and white-label deployments."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
