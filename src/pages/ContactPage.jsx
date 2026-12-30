import { useState } from "react";
import { Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { api } from "../lib/api";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";
import { PAGE_FAQS } from "../lib/data";

const PRODUCTS = [
  "Android Keys",
  "iPhone MDM",
  "Android TV",
  "EV Scooter",
  "Google DLC",
  "White-Label"
];
const VOLUMES = ["50 keys", "250 keys", "1,000+ keys", "Enterprise"];

export function ContactPage({ onOpenContact, onSelectPlatform }) {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    product: "Android Keys",
    monthlyVolume: "250 keys",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.createInquiry(form);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="py-14 lg:py-20">
          <div className="bento-gut grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-14 items-start">
        {/* Left Clean Contact Details (no outer card) */}
        <div className="py-2 flex flex-col justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              Contact &amp; Onboarding
            </span>
            <h1 className="mt-4 text-[clamp(32px,4vw,52px)] font-bold leading-[1.0] text-carbon">
              Start issuing EMI keys today.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-carbon/70 max-w-md">
              Book a live walkthrough, request trial keys, or scope a custom white-label launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="tel:+918882653043"
              className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine p-4 hover:border-carbon transition"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-lime shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-carbon/55">CALL DESK</span>
                <span className="font-mono text-sm font-bold text-carbon">+91 88826 53043</span>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-lime shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-carbon/55">ACTIVATION</span>
                <span className="text-sm font-bold text-carbon">Same-Day Setup</span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-lime shrink-0">
                <MessageSquare className="w-5 h-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-carbon/55">SUPPORT</span>
                <span className="text-sm font-bold text-carbon">WhatsApp &amp; Phone</span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white border border-stoneLine p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-lime shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-carbon/55">OFFICE</span>
                <span className="text-sm font-bold text-carbon">Noida, India</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-stoneLine text-center">
            {[
              { v: "< 2 hrs", l: "Callback" },
              { v: "50+", l: "Starter Pack" },
              { v: "7 Days", l: "White-Label" }
            ].map((m) => (
              <div key={m.l} className="rounded-xl bg-white px-3 py-2.5 border border-stoneLine">
                <span className="block font-mono text-lg font-bold text-cobalt">{m.v}</span>
                <span className="block text-[11px] text-carbon/60">{m.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Clean Form */}
        <div className="rounded-3xl border border-stoneLine bg-white p-6 sm:p-8 flex flex-col justify-center">
          {done ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-carbon text-lime">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-carbon">Request Logged</h2>
              <p className="text-sm text-carbon/70 max-w-sm mx-auto">
                Inquiry saved for <strong>{form.product}</strong> ({form.monthlyVolume}). Our team will connect shortly.
              </p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="btn-carbon rounded-xl px-6 py-2.5 text-sm font-bold"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                  Quick Request
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-carbon">
                  Tell us what you finance
                </h2>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-carbon/60 mb-2">
                  Device Category
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm({ ...form, product: p })}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        form.product === p
                          ? "bg-carbon text-lime shadow"
                          : "bg-sand text-carbon hover:bg-stoneLine"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="rounded-xl border border-stoneLine bg-alabaster px-4 py-3 text-sm text-carbon focus:border-cobalt focus:outline-none"
                />
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="rounded-xl border border-stoneLine bg-alabaster px-4 py-3 text-sm text-carbon focus:border-cobalt focus:outline-none"
                />
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-carbon/60 mb-2">
                  Monthly Key Volume
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {VOLUMES.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setForm({ ...form, monthlyVolume: v })}
                      className={`rounded-xl py-2.5 text-xs font-bold transition ${
                        form.monthlyVolume === v
                          ? "bg-carbon text-white shadow"
                          : "bg-sand text-carbon hover:bg-stoneLine"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <input
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="Shop / Distributor / NBFC Name"
                className="w-full rounded-xl border border-stoneLine bg-alabaster px-4 py-3 text-sm text-carbon focus:border-cobalt focus:outline-none"
              />

              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Optional note (models, ERP integration, white-label brand)"
                className="w-full rounded-xl border border-stoneLine bg-alabaster px-4 py-3 text-sm text-carbon focus:border-cobalt focus:outline-none"
              />

              {error && <p className="text-xs font-bold text-vermilion">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="btn-carbon w-full h-12 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-lime" />
                <span>{submitting ? "Sending..." : "Submit Contact Request"}</span>
              </button>
            </form>
          )}
        </div>
          </div>
        </div>

        <FaqSection
          faqs={PAGE_FAQS.contact}
          onOpenContact={onOpenContact}
          badge="Onboarding FAQ"
          title="Getting started with Lockverse."
          subtitle="Everything you need to know about trial keys, dealer training, and timelines."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
