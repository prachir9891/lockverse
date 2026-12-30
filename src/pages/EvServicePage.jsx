import { useState } from "react";
import { Zap } from "lucide-react";
import { ServicePageLayout } from "../components/ServicePageLayout";
import { EvScooterSimulator } from "../components/EvScooterSimulator";

export function EvServicePage({ onOpenContact, onSelectPlatform }) {
  const [status, setStatus] = useState("paid");

  return (
    <ServicePageLayout
      activeKey="ev"
      badge="EV IoT"
      title="EV Scooter Immobilizer App"
      summary="Park-safe motor lock at 0 km/h with live battery & GPS telemetry."
      icon={Zap}
      customer={[
        { k: "Safety", v: "Locks Only at 0 km/h" },
        { k: "Cluster", v: "Overdue Dash Alert" },
        { k: "Restore", v: "Instant Start Unlock" }
      ]}
      admin={[
        { k: "Telematics", v: "Battery & Live GPS" },
        { k: "Geofence", v: "Zone Breach Alerts" },
        { k: "Control", v: "CAN-Bus / Relay Cut" }
      ]}
      bullets={[
        "Never interrupts moving rides",
        "Instant unlock after EMI settles",
        "Live GPS & horn locate"
      ]}
      visual={<EvScooterSimulator compact status={status} onStatusChange={setStatus} />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
