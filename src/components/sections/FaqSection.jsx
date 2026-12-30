import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { KeyGlyph } from "../BrandMark";
import { FALLBACK_FAQS } from "../../lib/data";

export function FaqSection({
  faqs = FALLBACK_FAQS,
  onOpenContact,
  title = "Quick answers before you start.",
  subtitle = "Everything you need to know about keys, compliance, and white-label apps.",
  badge = "FAQ · Live Answers"
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const items = faqs?.length ? faqs : FALLBACK_FAQS;

  return (
    <section id="faq" className="py-16 lg:py-24 bg-sand/60 dot-grid border-t border-stoneLine scroll-mt-20">
      <div className="bento-gut grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-24 py-2 space-y-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              <span className="relative flex h-2 w-2">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-lime" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
              </span>
              <span>{badge}</span>
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight text-carbon">
              {title}
            </h2>
            <p className="mt-2 text-sm text-carbon/70">{subtitle}</p>
          </div>

          {/* Animated Topic Progress Card */}
          <div className="rounded-2xl border border-stoneLine bg-white/90 p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold">
              <span className="text-cobalt">READING TOPIC</span>
              <span className="text-carbon">
                {openFaq >= 0 ? `0${openFaq + 1} / 0${items.length}` : `00 / 0${items.length}`}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-cobalt transition-all duration-500 ease-out"
                style={{
                  width: `${openFaq >= 0 && items.length ? ((openFaq + 1) / items.length) * 100 : 0}%`
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenContact?.("Live Demo")}
            className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold transition active:translate-y-px"
          >
            <KeyGlyph className="w-4 h-4" />
            <span>Ask Sales</span>
          </button>
        </div>

        <div className="space-y-3.5">
          {items.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq._id || faq.question}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out ${
                  isOpen
                    ? "border-carbon bg-white shadow-bento -translate-y-0.5"
                    : "border-stoneLine bg-white/85 hover:border-cobalt/60 hover:bg-white hover:-translate-y-0.5"
                }`}
              >
                {/* Animated Acid-Lime Active Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-lime transition-all duration-300 ease-out ${
                    isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-300 ${
                        isOpen
                          ? "bg-carbon text-lime scale-105 shadow-carbon"
                          : "bg-sand text-carbon group-hover:bg-cobalt group-hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-base font-bold text-carbon">{faq.question}</span>
                  </div>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                      isOpen
                        ? "bg-lime text-carbon rotate-180"
                        : "bg-sand/70 text-carbon group-hover:bg-sand"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Smooth Grid Accordion Expand / Collapse */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-4 sm:pl-16 text-sm text-carbon/75 leading-relaxed">
                      <div className="border-t border-stoneLine/70 pt-3">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
