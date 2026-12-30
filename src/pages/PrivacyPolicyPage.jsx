import { LegalPageLayout } from "../components/LegalPageLayout";

const PRIVACY_ITEMS = [
  { num: "01", title: "Inquiry Data", body: "Business contact details are used solely to provision trial keys, demos, or white-label builds." },
  { num: "02", title: "Device Telemetry", body: "IMEI, serial, and EMI flags are processed strictly under active financing contracts." },
  { num: "03", title: "Final Release", body: "Once the last EMI settles, lock policies are permanently removed from the device." }
];

export function PrivacyPolicyPage({ onOpenContact, onSelectPlatform }) {
  return (
    <LegalPageLayout
      activeRoute="privacy"
      title="Privacy Policy"
      items={PRIVACY_ITEMS}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
