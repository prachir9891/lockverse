import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { FALLBACK_FAQS, FALLBACK_PLANS } from "../lib/data";
import { HeroBento } from "../components/sections/HeroBento";
import { DeviceLabSection } from "../components/sections/DeviceLabSection";
import { DlcFlowSection } from "../components/sections/DlcFlowSection";
import { PricingMatrixSection } from "../components/sections/PricingMatrixSection";
import { WhiteLabelAndFaqSection } from "../components/sections/WhiteLabelAndFaqSection";
import { Footer } from "../components/Footer";

export function HomePage({ onOpenContact, selectedPlatform, onSelectPlatform }) {
  const [plans, setPlans] = useState(FALLBACK_PLANS);
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);

  useEffect(() => {
    let active = true;
    Promise.allSettled([api.getPlans(), api.getFaqs()]).then(([p, f]) => {
      if (!active) return;
      if (p.status === "fulfilled" && p.value?.data?.length) setPlans(p.value.data);
      if (f.status === "fulfilled" && f.value?.data?.length) setFaqs(f.value.data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HeroBento onOpenContact={onOpenContact} />
        <DeviceLabSection
          onOpenContact={onOpenContact}
          selectedPlatform={selectedPlatform}
          onSelectPlatform={onSelectPlatform}
        />
        <DlcFlowSection onOpenContact={onOpenContact} />
        <PricingMatrixSection plans={plans} onOpenContact={onOpenContact} />
        <WhiteLabelAndFaqSection faqs={faqs} onOpenContact={onOpenContact} />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
