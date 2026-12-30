import { useState } from "react";
import { Tv } from "lucide-react";
import { ServicePageLayout } from "../components/ServicePageLayout";
import { SmartTvSimulator } from "../components/SmartTvSimulator";

export function AndroidTvServicePage({ onOpenContact, onSelectPlatform }) {
  const [mode, setMode] = useState("unlocked");

  return (
    <ServicePageLayout
      activeKey="tv"
      badge="Smart TV OS"
      title="Android TV Locker App"
      summary="Non-intrusive corner reminders and full-screen payment locks."
      icon={Tv}
      customer={[
        { k: "Pre-Due", v: "Corner Banner Alert" },
        { k: "Overdue", v: "Full-Screen UPI Lock" },
        { k: "Guard", v: "Reset & Sideload Block" }
      ]}
      admin={[
        { k: "Sync", v: "Control by MAC / Serial" },
        { k: "Rules", v: "Auto Grace Schedule" },
        { k: "Unlock", v: "Instant Stream Restore" }
      ]}
      bullets={[
        "Corner alerts before due date",
        "Full-screen overlay on default",
        "Blocks factory reset"
      ]}
      visual={<SmartTvSimulator compact mode={mode} onModeChange={setMode} />}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
