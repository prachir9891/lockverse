import { Smartphone } from "lucide-react";
import { AndroidSimulator } from "../components/AndroidSimulator";
import { DevicePageLayout } from "../components/DevicePageLayout";
import { PAGE_FAQS } from "../lib/data";

export function AndroidKeysPage({ onOpenContact, onSelectPlatform }) {
  return (
    <DevicePageLayout
      num="01"
      tag="Phone EMI"
      name="Android Keys"
      product="Android Keys"
      price="₹149 / key"
      icon={Smartphone}
      headline="Full Device-Owner EMI control for every Android phone."
      summary="30-second QR enrollment with live app locking, uninstall defense, FRP reset block, SIM swap alerts, and GPS pings."
      bullets={[
        "30s QR & Zero-Touch enrollment at counter",
        "Blocks uninstall, safe mode & factory reset",
        "Instant SIM swap alert & on-demand GPS ping"
      ]}
      steps={[
        { step: "Step 01", title: "30s Counter QR Scan", desc: "Scan the dealer QR during setup to bind Android Device Owner & FRP protection." },
        { step: "Step 02", title: "Auto Pre-Due Reminder", desc: "Send non-intrusive EMI banners with one-tap UPI payment links 3 days before due date." },
        { step: "Step 03", title: "0.8s App Lock & Alerts", desc: "Restrict apps on overdue EMIs and alert the shop on SIM swaps while keeping SOS active." },
        { step: "Step 04", title: "Final EMI Release", desc: "Unlock permanently after final settlement and clear all device restrictions." }
      ]}
      faqs={PAGE_FAQS.device_android}
      prevPage={{ to: "/devices/dlc", label: "05 · Google DLC" }}
      nextPage={{ to: "/devices/iphone", label: "02 · iPhone MDM" }}
      simulator={<AndroidSimulator />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
