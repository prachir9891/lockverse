import { Smartphone } from "lucide-react";
import { IphoneSimulator } from "../components/IphoneSimulator";
import { DevicePageLayout } from "../components/DevicePageLayout";
import { PAGE_FAQS } from "../lib/data";

export function IphoneMdmPage({ onOpenContact, onSelectPlatform }) {
  return (
    <DevicePageLayout
      num="02"
      tag="Apple iOS"
      name="iPhone MDM"
      product="iPhone MDM"
      price="₹299 / key"
      icon={Smartphone}
      headline="Supervised Apple ABM & DEP lock control for financed iPhones."
      summary="Schedule pre-due notices, display custom shop lock screens with direct Call Shop support, and block profile removal."
      bullets={[
        "Apple Business Manager (ABM / DEP) supervision",
        "Custom EMI due & overdue lock-screen notices",
        "1-click profile release upon final settlement"
      ]}
      steps={[
        { step: "Step 01", title: "ABM / DEP Supervision", desc: "Bind the financed iPhone serial under supervised Apple Business Manager enrollment." },
        { step: "Step 02", title: "Due-Day Lock Notices", desc: "Push scheduled T-3 and due-day reminders straight to the iOS lock screen." },
        { step: "Step 03", title: "Overdue MDM Lock & Call", desc: "Show custom overdue notice with Pay Unlock and direct Call Shop dialer." },
        { step: "Step 04", title: "Clean Profile Removal", desc: "Release supervision cleanly with one click as soon as the final EMI settles." }
      ]}
      faqs={PAGE_FAQS.device_iphone}
      prevPage={{ to: "/devices/android", label: "01 · Android Keys" }}
      nextPage={{ to: "/devices/tv", label: "03 · Android TV" }}
      simulator={<IphoneSimulator />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
