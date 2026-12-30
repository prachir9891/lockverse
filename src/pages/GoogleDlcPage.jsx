import { ShieldCheck } from "lucide-react";
import { DlcSimulator } from "../components/DlcSimulator";
import { DevicePageLayout } from "../components/DevicePageLayout";
import { PAGE_FAQS } from "../lib/data";

export function GoogleDlcPage({ onOpenContact, onSelectPlatform }) {
  return (
    <DevicePageLayout
      num="05"
      tag="OEM Native"
      name="Google DLC"
      product="Google DLC"
      price="₹149 / key"
      icon={ShieldCheck}
      headline="Lock and release financed phones with Google’s native DLC system."
      summary="Register IMEIs before sale so Android devices pull EMI policies natively during setup without manual APK sideloading."
      bullets={[
        "Zero manual APK sideloading at the counter",
        "OS-level enforcement across factory resets",
        "One-click final release restores retail mode"
      ]}
      steps={[
        { step: "Step 01", title: "IMEI Register", desc: "Bind phone IMEI straight to Google Device Lock Controller before checkout." },
        { step: "Step 02", title: "Auto-Provision", desc: "Phone pulls the EMI financing policy automatically during initial Android setup." },
        { step: "Step 03", title: "Native EMI Guard", desc: "Apply OS-level restrictions on default while Emergency SOS & shop calls remain open." },
        { step: "Step 04", title: "Final Release", desc: "Clear all limits permanently with one click once the final EMI installment settles." }
      ]}
      faqs={PAGE_FAQS.device_dlc}
      prevPage={{ to: "/devices/ev", label: "04 · EV Scooter" }}
      nextPage={{ to: "/devices/android", label: "01 · Android Keys" }}
      simulator={<DlcSimulator />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
