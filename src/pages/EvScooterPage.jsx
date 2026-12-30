import { useState } from "react";
import { Zap } from "lucide-react";
import { EvScooterSimulator } from "../components/EvScooterSimulator";
import { DevicePageLayout } from "../components/DevicePageLayout";
import { PAGE_FAQS } from "../lib/data";

export function EvScooterPage({ onOpenContact, onSelectPlatform }) {
  const [evStatus, setEvStatus] = useState("paid");

  return (
    <DevicePageLayout
      num="04"
      tag="2W Telematics"
      name="EV Scooter"
      product="EV Scooter"
      price="₹249 / key"
      icon={Zap}
      headline="0 km/h park-safe immobilizer with live battery & GPS telemetry."
      summary="Never interrupts a moving ride—waits until 0 km/h before locking ignition, with horn/blinker locate and live SOC tracking."
      bullets={[
        "Safe-Lock engages strictly at 0 km/h parked state",
        "Live battery SOC, speed mode & geofence alerts",
        "Remote horn, blinker & GPS locate command"
      ]}
      steps={[
        { step: "Step 01", title: "IoT Telematics Pairing", desc: "Link the scooter CAN-bus / relay unit to your Lockverse fleet portal." },
        { step: "Step 02", title: "Live Speed & Battery Sync", desc: "Monitor battery SOC, ECO/SPORT speed telemetry, and geofence status." },
        { step: "Step 03", title: "0 km/h Park-Safe Lock", desc: "Wait until speed reaches 0 km/h before blocking ignition—never while riding." },
        { step: "Step 04", title: "Instant Start Unlock", desc: "Restore ignition immediately and trigger horn/GPS locate whenever needed." }
      ]}
      faqs={PAGE_FAQS.device_ev}
      prevPage={{ to: "/devices/tv", label: "03 · Android TV" }}
      nextPage={{ to: "/devices/dlc", label: "05 · Google DLC" }}
      simulator={
        <div className="stage-enter">
          <EvScooterSimulator status={evStatus} onStatusChange={setEvStatus} />
        </div>
      }
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
