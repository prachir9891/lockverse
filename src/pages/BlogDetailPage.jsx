import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { api } from "../lib/api";
import { FALLBACK_POSTS, PAGE_FAQS } from "../lib/data";
import { KeyGlyph } from "../components/BrandMark";
import { FaqSection } from "../components/sections/FaqSection";
import { Footer } from "../components/Footer";
import { GuideVisual } from "../components/GuideVisual";

export function BlogDetailPage({ onOpenContact, onSelectPlatform }) {
  const { slug } = useParams();
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [checked, setChecked] = useState({});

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

  const currentIdx = Math.max(
    0,
    posts.findIndex((p) => p.slug === slug)
  );
  const post = posts[currentIdx] || posts[0] || FALLBACK_POSTS[0];
  const nextPost = posts[(currentIdx + 1) % posts.length];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="py-10 lg:py-14 bg-alabaster border-b border-stoneLine dot-grid">
          <div className="bento-gut max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon hover:text-cobalt transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Guides</span>
              </Link>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-carbon px-3 py-1 font-mono text-xs font-bold text-lime">
                  {post.tag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white border border-stoneLine px-3 py-1 font-mono text-xs text-carbon/70">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold leading-[1.06] text-carbon">
              {post.title}
            </h1>

            {/* In Short Plain-English Callout + Normal-Sized Visual Diagram */}
            <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-5 items-center">
              <div className="rounded-2xl border border-cobalt/25 bg-cobalt-soft/60 p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt">
                  In Short
                </span>
                <p className="mt-1 text-base font-semibold text-carbon leading-relaxed">
                  {post.summary}
                </p>
              </div>
              <GuideVisual slug={post.slug} compact />
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="bento-gut max-w-4xl space-y-10">
            {/* Simple Step-by-Step Breakdown */}
            {post.steps?.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-carbon">
                  How it works in 3 simple steps
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {post.steps.map((st, idx) => (
                    <div
                      key={st.title}
                      className="rounded-2xl border border-stoneLine bg-white p-5 space-y-2"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-carbon font-mono text-xs font-bold text-lime">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-carbon">{st.title}</h3>
                      <p className="text-xs text-carbon/70 leading-relaxed">{st.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Dealer Checklist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-carbon">
                  Quick Shop Checklist (Tap to check off)
                </h2>
                <span className="font-mono text-xs font-bold text-cobalt">
                  {(post.points || []).filter((pt) => checked[pt]).length} / {(post.points || []).length}
                </span>
              </div>

              <div className="space-y-2.5">
                {(post.points || []).map((pt) => {
                  const ok = Boolean(checked[pt]);
                  return (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => setChecked((c) => ({ ...c, [pt]: !c[pt] }))}
                      className={`w-full rounded-2xl border p-4 text-left flex items-center gap-3 transition ${
                        ok
                          ? "bg-carbon text-white border-carbon shadow-carbon"
                          : "bg-white text-carbon border-stoneLine hover:border-carbon"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                          ok ? "bg-lime text-carbon" : "bg-sand text-cobalt"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-bold">{pt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-stoneLine">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact("Live Demo")}
                  className="btn-carbon inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold"
                >
                  <KeyGlyph className="w-4 h-4" />
                  <span>Book Live Demo</span>
                </button>
                {post.deviceLink && (
                  <Link
                    to={post.deviceLink}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-cobalt-soft border border-cobalt/20 px-4 text-sm font-bold text-cobalt hover:bg-cobalt hover:text-white transition"
                  >
                    <span>{post.deviceLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>

              {nextPost && nextPost.slug !== post.slug && (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-carbon hover:text-cobalt transition"
                >
                  <span>Next: {nextPost.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </section>

        <FaqSection
          faqs={PAGE_FAQS.blog}
          onOpenContact={onOpenContact}
          badge="Playbook FAQ"
          title="Operations & recovery questions."
          subtitle="Best practices for reminders, SIM alerts, and cloud unlocks."
        />
      </main>
      <Footer onOpenContact={onOpenContact} onSelectPlatform={onSelectPlatform} />
    </div>
  );
}
