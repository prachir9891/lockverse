import { useState } from "react";
import { Tv } from "lucide-react";
import { SmartTvSimulator } from "../components/SmartTvSimulator";
import { DevicePageLayout } from "../components/DevicePageLayout";
import { PAGE_FAQS } from "../lib/data";

export function AndroidTvPage({ onOpenContact, onSelectPlatform }) {
  const [tvMode, setTvMode] = useState("unlocked");

  return (
    <DevicePageLayout
      num="03"
      tag="Smart TV"
      name="Android TV"
      product="Android TV"
      price="₹249 / key"
      icon={Tv}
      headline="Corner reminders and full-screen UPI locks for Smart TVs."
      summary="Keep viewers notified with gentle corner alerts before due date, and enforce instant UPI QR lock screens on default."
      bullets={[
        "Non-intrusive corner EMI reminder overlay",
        "Full-screen UPI QR payment lock on overdue",
        "Blocks sideloading & factory reset bypasses"
      ]}
      steps={[
        { step: "Step 01", title: "MAC / Serial Binding", desc: "Install the Lockverse TV agent and bind the Smart TV serial to your EMI plan." },
        { step: "Step 02", title: "Corner Toast Alerts", desc: "Display subtle corner due-date reminders without interrupting live shows or movies." },
        { step: "Step 03", title: "Full-Screen UPI Lock", desc: "On missed payment, show a crisp UPI QR lock screen while blocking reset and sideloading." },
        { step: "Step 04", title: "Instant Stream Restore", desc: "Resume channels and apps automatically within 1 second after UPI payment." }
      ]}
      faqs={PAGE_FAQS.device_tv}
      prevPage={{ to: "/devices/iphone", label: "02 · iPhone MDM" }}
      nextPage={{ to: "/devices/ev", label: "04 · EV Scooter" }}
      simulator={
        <div className="stage-enter">
          <SmartTvSimulator mode={tvMode} onModeChange={setTvMode} />
        </div>
      }
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
