import { Layers } from "lucide-react";
import { ServicePageLayout } from "../components/ServicePageLayout";
import { WhiteLabelSimulator } from "../components/WhiteLabelSimulator";

export function WhiteLabelSuitePage({ onOpenContact, onSelectPlatform }) {
  return (
    <ServicePageLayout
      activeKey="white-label"
      badge="White-Label Suite"
      title="Custom Branded EMI Locker"
      summary="Your logo, app name, domain, and multi-tier dealer hierarchy."
      icon={Layers}
      customer={[
        { k: "Brand App", v: "Your Icon & Colors" },
        { k: "Lock Screen", v: "Custom UPI Deep-Link" },
        { k: "Emergency", v: "SOS Always Open" }
      ]}
      admin={[
        { k: "Hierarchy", v: "Admin · Distributor · Shop" },
        { k: "Key Pool", v: "Instant Transfers" },
        { k: "Webhooks", v: "NBFC / ERP Sync" }
      ]}
      bullets={[
        "Custom Play Store & domain setup",
        "Full dealer & sub-dealer wallet",
        "API webhooks for auto-unlock"
      ]}
      visual={<WhiteLabelSimulator />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
