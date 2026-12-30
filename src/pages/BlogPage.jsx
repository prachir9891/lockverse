import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Clock, Search, Sparkles } from "lucide-react";
import { api } from "../lib/api";
import { FALLBACK_POSTS, PAGE_FAQS } from "../lib/data";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";
import { GuideVisual } from "../components/GuideVisual";

const QUICK_STEPS = [
  { num: "01", title: "Enroll Device", desc: "30s QR scan or IMEI bind at sale" },
  { num: "02", title: "Auto Remind", desc: "Polite UPI alert 3 days before due" },
  { num: "03", title: "Safe Lock", desc: "0.8s lock on overdue (SOS open)" },
  { num: "04", title: "Instant Unlock", desc: "Auto-release when EMI settles" }
];

export function BlogPage({ onOpenContact, onSelectPlatform }) {
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [tag, setTag] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .getPosts()
      .then((res) => {
        if (res?.data?.length >= FALLBACK_POSTS.length) {
          setPosts(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const tags = ["All", ...new Set(posts.map((p) => p.tag))];
  const normalizedQuery = query.trim().toLowerCase();
  const visible = posts.filter((p) => {
    const matchTag = tag === "All" || p.tag === tag;
    const matchQuery =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.summary.toLowerCase().includes(normalizedQuery) ||
      p.tag.toLowerCase().includes(normalizedQuery);
    return matchTag && matchQuery;
  });

  const [lead, ...rest] = visible;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Clean Hero & Quick 4-Step Overview */}
        <section className="py-12 lg:py-16 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft border border-cobalt/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Easy Field Guides</span>
                </span>
                <h1 className="mt-3 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] text-carbon">
                  Simple guides to run EMI locking smoothly.
                </h1>
                <p className="mt-3 text-sm sm:text-base text-carbon/70 leading-relaxed">
                  Step-by-step playbooks written for mobile shops, electronics dealers, EV showrooms, and NBFC teams—no technical jargon.
                </p>
              </div>

              {/* Search Box */}
              <div className="w-full lg:w-80 relative">
                <Search className="w-4 h-4 text-carbon/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search guides (UPI, EV, iPhone...)"
                  className="w-full rounded-xl border border-stoneLine bg-white pl-10 pr-4 py-2.5 text-sm text-carbon placeholder:text-carbon/45 focus:border-cobalt focus:outline-none shadow-sm"
                />
              </div>
            </div>

            {/* 30-Second Visual Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {QUICK_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl border border-stoneLine bg-white p-4 flex items-start gap-3"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-carbon font-mono text-[11px] font-bold text-lime">
                    {st.num}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-carbon">{st.title}</p>
                    <p className="mt-0.5 text-xs text-carbon/65">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap rounded-2xl bg-carbon p-1.5 gap-1">
                {tags.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTag(t)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                      tag === t ? "bg-lime text-carbon" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs font-bold text-carbon/55">
                {visible.length} {visible.length === 1 ? "Guide" : "Guides"} Available
              </span>
            </div>
          </div>
        </section>

        {/* Guides Content Section */}
        <section className="py-12 lg:py-16">
          <div className="bento-gut space-y-8">
            {visible.length === 0 ? (
              <div className="rounded-3xl border border-stoneLine bg-white p-10 text-center space-y-3">
                <p className="text-lg font-bold text-carbon">No matching guides found</p>
                <p className="text-sm text-carbon/65">Try clearing your search or selecting All topics.</p>
                <button
                  type="button"
                  onClick={() => {
                    setTag("All");
                    setQuery("");
                  }}
                  className="btn-carbon rounded-xl px-5 py-2 text-xs font-bold"
                >
                  Show All Guides
                </button>
              </div>
            ) : (
              <>
                {/* Featured Lead Guide */}
                {lead && (
                  <div className="rounded-3xl bg-carbon text-white p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-center shadow-bento dot-grid-dark border border-cobalt/30">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-carbon">
                          <Sparkles className="w-3 h-3" />
                          <span>Featured Guide</span>
                        </span>
                        <span className="font-mono text-xs font-bold text-cobalt-bright">
                          {lead.tag} · {lead.readTime} read
                        </span>
                      </div>

                      <h2 className="mt-3 text-xl sm:text-3xl font-bold leading-tight">
                        {lead.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-white/75 leading-relaxed max-w-xl">
                        {lead.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/blog/${lead.slug}`}
                          className="inline-flex h-10 items-center gap-2 rounded-xl bg-lime px-4 text-xs font-extrabold text-carbon hover:bg-lime-deep transition"
                        >
                          <span>Read Step-by-Step Guide</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        {lead.deviceLink && (
                          <Link
                            to={lead.deviceLink}
                            className="btn-carbon inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold border-white/20"
                          >
                            <span>{lead.deviceLabel}</span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2.5 max-w-md w-full lg:ml-auto">
                      <GuideVisual slug={lead.slug} compact />
                      <div className="rounded-xl border border-white/10 bg-carbon-card/90 p-3 space-y-1.5">
                        {(lead.points || []).slice(0, 2).map((pt) => (
                          <div
                            key={pt}
                            className="text-xs font-medium flex items-start gap-2"
                          >
                            <Check className="w-3.5 h-3.5 text-lime shrink-0 mt-0.5" />
                            <span className="text-white/90 leading-snug">{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Remaining Guides Grid (3-column normal blog cards) */}
                {rest.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {rest.map((p, idx) => (
                      <div
                        key={p.slug}
                        className="rounded-2xl border border-stoneLine bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-carbon hover:shadow-bento transition-all duration-300"
                      >
                        <div className="space-y-3">
                          <GuideVisual slug={p.slug} compact />

                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-sand px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-cobalt">
                              {p.tag}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-carbon/55">
                              <Clock className="w-3 h-3" />
                              <span>{p.readTime}</span>
                            </span>
                          </div>

                          <h2 className="text-lg font-bold text-carbon leading-snug">
                            {p.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-carbon/70 leading-relaxed line-clamp-2">
                            {p.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-stoneLine/70">
                          <Link
                            to={`/blog/${p.slug}`}
                            className="btn-carbon inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold"
                          >
                            <span>Read Guide</span>
                            <ArrowRight className="w-3.5 h-3.5 text-lime" />
                          </Link>
                          <span className="font-mono text-xs font-bold text-carbon/30">
                            0{idx + 2}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <FaqSection
          faqs={PAGE_FAQS.blog}
          onOpenContact={onOpenContact}
          badge="Guides FAQ"
          title="Operations & recovery questions."
          subtitle="Best practices for reminders, SIM alerts, and cloud unlocks."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
