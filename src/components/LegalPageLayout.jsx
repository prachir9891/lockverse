import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { FaqSection } from "./sections/FaqSection";
import { Footer } from "./Footer";
import { PAGE_FAQS } from "../lib/data";

export function LegalPageLayout({
  activeRoute,
  title,
  items,
  onOpenContact,
  onSelectPlatform
}) {
  const isPrivacy = activeRoute === "privacy";

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="py-14 lg:py-20">
          <div className="bento-gut max-w-4xl space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon hover:text-vermilion"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <div className="inline-flex rounded-2xl bg-carbon p-1">
                <Link
                  to="/privacy-policy"
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold ${
                    isPrivacy ? "bg-lime text-carbon" : "text-white/70"
                  }`}
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/disclaimer"
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold ${
                    !isPrivacy ? "bg-lime text-carbon" : "text-white/70"
                  }`}
                >
                  Disclaimer
                </Link>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-carbon">{title}</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {items.map((i) => (
                <div key={i.num} className="rounded-3xl border border-stoneLine bg-white p-6 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-carbon font-mono text-xs font-bold text-lime">
                    {i.num}
                  </span>
                  <h2 className="text-lg font-bold text-carbon">{i.title}</h2>
                  <p className="text-xs text-carbon/70 leading-relaxed">{i.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FaqSection
          faqs={PAGE_FAQS.legal}
          onOpenContact={onOpenContact}
          badge="Compliance FAQ"
          title="Privacy & policy clarifications."
          subtitle="Answers regarding consent, SOS access, and loan completion release."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
