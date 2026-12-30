import { useState, useEffect } from "react";
import { X, CheckCircle2, Send } from "lucide-react";
import { api } from "../lib/api";

const PRODUCTS = [
  "Android Keys",
  "iPhone MDM",
  "Android TV",
  "EV Scooter",
  "Google DLC",
  "White-Label"
];

const VOLUMES = ["50 keys", "250 keys", "1,000+ keys", "Enterprise"];

export function ContactModal({ open, defaultProduct, onClose }) {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    product: defaultProduct || "Android Keys",
    monthlyVolume: "250 keys",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setDone(false);
      setError("");
      setForm((prev) => ({ ...prev, product: defaultProduct || "Android Keys" }));
    }
  }, [open, defaultProduct]);

  if (!open) return null;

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
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-carbon/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90svh] overflow-y-auto rounded-[28px] border border-stoneLine bg-alabaster p-5 sm:p-8 text-carbon shadow-bento"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-xl bg-carbon p-2 text-white hover:bg-carbon-card"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-carbon text-lime">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold">Key Request Logged</h3>
            <p className="text-sm text-carbon/70 max-w-sm mx-auto">
              Selected: <strong>{form.product}</strong>. Our desk will reach out shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-carbon inline-flex h-11 items-center rounded-xl px-6 text-sm font-bold"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              Instant Onboarding
            </span>
            <h3 className="mt-1 text-3xl font-bold">Request Keys or Demo</h3>

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {PRODUCTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setForm({ ...form, product: p })}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      form.product === p
                        ? "bg-carbon text-lime"
                        : "bg-sand text-carbon hover:bg-stoneLine"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="rounded-xl border border-stoneLine bg-white px-3.5 py-2.5 text-sm text-carbon focus:border-carbon focus:outline-none"
                />
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="rounded-xl border border-stoneLine bg-white px-3.5 py-2.5 text-sm text-carbon focus:border-carbon focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {VOLUMES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setForm({ ...form, monthlyVolume: v })}
                    className={`rounded-xl py-2 text-[11px] font-bold transition ${
                      form.monthlyVolume === v
                        ? "bg-carbon text-white"
                        : "bg-sand text-carbon hover:bg-stoneLine"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <input
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="Shop / NBFC Name"
                className="w-full rounded-xl border border-stoneLine bg-white px-3.5 py-2.5 text-sm text-carbon focus:border-carbon focus:outline-none"
              />

              {error && <p className="text-xs font-bold text-vermilion">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="btn-carbon w-full h-11 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-lime" />
                <span>{submitting ? "Sending..." : "Submit Request"}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
