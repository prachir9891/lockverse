import { LegalPageLayout } from "../components/LegalPageLayout";

const DISCLAIMER_ITEMS = [
  { num: "01", title: "Written Consent", body: "Merchants must disclose device locking before sale and capture written customer consent." },
  { num: "02", title: "Local Lending Rules", body: "Lock actions must follow applicable regional notice periods and lending regulations." },
  { num: "03", title: "Emergency SOS", body: "Emergency calls and support dialers remain accessible even when locked." }
];

export function DisclaimerPage({ onOpenContact, onSelectPlatform }) {
  return (
    <LegalPageLayout
      activeRoute="disclaimer"
      title="Compliance Disclaimer"
      items={DISCLAIMER_ITEMS}
      onOpenContact={onOpenContact}
      onSelectPlatform={onSelectPlatform}
    />
  );
}
