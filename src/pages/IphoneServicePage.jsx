import { Smartphone } from "lucide-react";
import { ServicePageLayout } from "../components/ServicePageLayout";
import { IphoneSimulator } from "../components/IphoneSimulator";

export function IphoneServicePage({ onOpenContact, onSelectPlatform }) {
  return (
    <ServicePageLayout
      activeKey="iphone"
      badge="Apple MDM"
      title="iPhone Supervised MDM"
      summary="Lock-screen EMI notices, profile lock, and lost-mode tracking."
      icon={Smartphone}
      customer={[
        { k: "Lock Notice", v: "Custom Shop Message" },
        { k: "Guard", v: "Erase & Profile Locked" },
        { k: "Support", v: "Direct Call Shop" }
      ]}
      admin={[
        { k: "Provision", v: "ABM / DEP Supervision" },
        { k: "Lost Mode", v: "Remote Lock + Map" },
        { k: "Release", v: "Auto Profile Removal" }
      ]}
      bullets={[
        "Custom EMI message on iOS lock screen",
        "Blocks erase & MDM removal",
        "Remote lost-mode tracking"
      ]}
      visual={<IphoneSimulator compact />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
