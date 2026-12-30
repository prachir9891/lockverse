import { Smartphone } from "lucide-react";
import { ServicePageLayout } from "../components/ServicePageLayout";
import { AndroidSimulator } from "../components/AndroidSimulator";

export function AndroidServicePage({ onOpenContact, onSelectPlatform }) {
  return (
    <ServicePageLayout
      activeKey="android"
      badge="Android APK"
      title="Android EMI Locker App"
      summary="30-second QR enrollment with reset, uninstall, and SIM swap guards."
      icon={Smartphone}
      customer={[
        { k: "Setup", v: "30s QR / Zero-Touch" },
        { k: "Protection", v: "FRP & Uninstall Block" },
        { k: "Reminders", v: "Banner & Full Overlay" }
      ]}
      admin={[
        { k: "SIM Guard", v: "Instant Swap Alert" },
        { k: "Location", v: "On-Demand GPS Ping" },
        { k: "Release", v: "1-Click Final Unlock" }
      ]}
      bullets={[
        "Works across all Android OEMs",
        "Blocks factory reset & safe mode",
        "Live SIM alert & GPS ping"
      ]}
      visual={<AndroidSimulator compact />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
