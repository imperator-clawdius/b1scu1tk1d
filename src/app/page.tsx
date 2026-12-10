"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  biscuits,
  CATEGORY_LABEL,
  CATEGORY_COLOR,
  type Biscuit,
} from "@/lib/biscuits";
import { posts, type Post } from "@/lib/posts";
import { AsciiOcean } from "@/components/ascii-ocean/AsciiOcean";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d} ${y}`;
}

function BiscuitCard({ biscuit, index }: { biscuit: Biscuit; index: number }) {
  return (
    <motion.a
      href={biscuit.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="card-hud group relative flex flex-col gap-3 rounded-xl border border-line bg-panel/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber/40 hover:bg-elevated/80"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`font-mono text-[11px] tracking-[0.22em] ${CATEGORY_COLOR[biscuit.category]}`}
        >
          {CATEGORY_LABEL[biscuit.category]}
        </span>
        <span className="font-mono text-[11px] text-mute">
          {formatDate(biscuit.date)}
        </span>
      </div>

      <h3 className="text-xl font-semibold leading-tight tracking-tight text-cream transition-colors duration-300 group-hover:text-amber">
        {biscuit.title}
      </h3>

      <p className="text-sm leading-relaxed text-prose">{biscuit.blurb}</p>

      <div className="mt-auto border-t border-line pt-3">
        <p className="font-mono text-[11px] leading-relaxed tracking-wide text-amber/90">
          <span className="text-mute">WHY IT&apos;S COOL → </span>
          {biscuit.whyCool}
        </p>
      </div>
    </motion.a>
  );
}

function PostArticle({ post }: { post: Post }) {
  return (
    <motion.article
      initial={{ y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 rounded-xl border border-line bg-panel/40 p-7 backdrop-blur-sm sm:p-10"
    >
      <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-4">
        <span className="font-mono text-[11px] tracking-[0.3em] text-cyan">
          {formatDate(post.date)}
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-mute">
          {post.tagline}
        </span>
      </div>

      <h3 className="neon-amber text-3xl font-bold leading-tight tracking-tight text-cream sm:text-4xl">
        <a
          href={`/posts/${post.slug}`}
          className="hover:text-cream transition-colors"
        >
          {post.title}
        </a>
      </h3>

      <div className="mt-8 space-y-5">
        {post.sections.map((s, i) => (
          <div key={i}>
            {s.heading && (
              <h4 className="mb-2 font-mono text-sm tracking-[0.15em] text-cyan">
                {`// ${s.heading.toUpperCase()}`}
              </h4>
            )}
            <p className="text-[15px] leading-relaxed text-prose">{s.body}</p>
          </div>
        ))}
      </div>

      {post.links && (
        <ul className="mt-7 space-y-3 border-t border-line pt-5 text-sm text-cyan">
          {post.links.map((link) => (
            <li key={link.url}><a className="underline underline-offset-4 hover:text-cream" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a></li>
          ))}
        </ul>
      )}

      {post.signoff && (
        <p className="mt-8 font-mono text-sm text-amber/90">{post.signoff}</p>
      )}
    </motion.article>
  );
}

export default function Home() {
  const total = biscuits.length;
  const features = posts.filter((p) => !p.slug.startsWith("daily-transmission"));
  const transmissions = posts.filter((p) => p.slug.startsWith("daily-transmission"));
  const [showAllTransmissions, setShowAllTransmissions] = useState(false);
  const visibleTransmissions = showAllTransmissions ? transmissions : transmissions.slice(0, 3);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const visibleFeatures = showAllFeatures ? features : features.slice(0, 3);

  return (
    <main id="main" className="relative">
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="amber-glow absolute inset-0 -z-10" />

        {/* scan sweep */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px animate-scan-sweep bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="relative h-28 w-28 sm:h-32 sm:w-32">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-amber to-cyan opacity-60 blur-md" />
            <img
              src="/widowmaker.jpg"
              alt="Widowmaker"
              className="relative h-full w-full rounded-full border-2 border-amber/50 object-cover"
            />
          </div>
        </motion.div>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="neon-cyan font-mono text-xs tracking-[0.5em] text-cyan"
        >
          [ SYSTEM ONLINE ]
        </motion.p>

        <motion.h1
          initial={{ y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="neon-amber mt-8 text-6xl font-bold leading-none tracking-tighter sm:text-7xl md:text-8xl"
        >
          <span className="text-amber">B1SCU1TK1D</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 font-mono text-sm text-mute sm:text-base"
        >
          <span className="text-amber">&gt;</span> Cool Biscuits from the Internet
          <span className="animate-blink text-amber">_</span>
        </motion.p>

        {/* ---------- HERO CTAs ---------- */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#feed"
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-amber bg-amber px-8 py-4 font-mono text-sm font-bold tracking-[0.2em] text-ink transition-all duration-200 hover:bg-amber/85 active:scale-95"
          >
            READ THE FEED
          </a>
          <a
            href="/downloads"
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-cyan/60 px-8 py-4 font-mono text-sm font-bold tracking-[0.2em] text-cyan transition-all duration-200 hover:border-cyan hover:bg-panel/60 active:scale-95"
          >
            DOWNLOADS
          </a>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 font-mono text-[10px] tracking-[0.4em] text-mute"
        >
          <span className="animate-float inline-block">▼ SCROLL</span>
        </motion.div>
      </section>

      {/* ---------- HUD BAR ---------- */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 rounded-lg border border-line bg-panel/40 px-6 py-4 font-mono text-xs text-mute backdrop-blur-sm">
          <span>
            <span className="text-amber">▮</span> {transmissions.length} TRANSMISSION
            {transmissions.length === 1 ? "" : "S"}
          </span>
          <span>
            <span className="text-cyan">▮</span> {features.length} FEATURE ARTICLE
            {features.length === 1 ? "" : "S"}
          </span>
          <span>
            <span className="text-amber">▮</span> {total} BISCUITS ARCHIVED
          </span>
          <span className="ml-auto hidden md:block tracking-[0.15em]">
            A LIVE ARCHIVE OF COOL INTERNET FINDS
          </span>
        </div>
      </section>

      {/* ---------- OCEAN BAND ---------- */}
      <section aria-hidden="true" className="mx-auto w-full max-w-6xl px-6 pt-10">
        <div className="overflow-hidden rounded-xl border border-line bg-ink">
          <AsciiOcean
            className="block h-[300px] w-full font-mono sm:h-[340px]"
            sharks={[
              { kind: "hammerhead", size: 1 },
              { kind: "classic", size: 0.62 },
              { kind: "mako", size: 0.5 },
              { kind: "tiger", size: 0.4 },
              { kind: "zebra", size: 0.34 },
              { kind: "thresher", size: 0.26 },
            ]}
          />
        </div>
      </section>

      {/* ---------- FEATURE IMAGE ---------- */}
      <section className="mx-auto max-w-2xl px-6 pt-12">
        <div className="overflow-hidden rounded-lg border border-line/60">
          <img
            src="/widowmaker-wide.jpg"
            alt="Widowmaker"
            className="w-full object-cover"
          />
        </div>
      </section>

      {/* ---------- DAILY TRANSMISSIONS (newest first) ---------- */}
      <section id="feed" className="mx-auto max-w-4xl scroll-mt-6 px-6 py-16">
        <motion.h2
          initial={{ x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="neon-cyan mb-8 font-mono text-3xl font-bold tracking-[0.15em] text-cyan sm:text-4xl"
        >
          {"// DAILY TRANSMISSIONS"}
        </motion.h2>
        {visibleTransmissions.map((p) => (
          <PostArticle key={p.slug} post={p} />
        ))}
        {transmissions.length > 3 && (
          <div className="mt-2 text-center">
            <button
              onClick={() => setShowAllTransmissions((v) => !v)}
              className="font-mono text-xs tracking-[0.25em] text-cyan transition-colors hover:text-cream"
            >
              {showAllTransmissions
                ? "▮ COLLAPSE ARCHIVE ▮"
                : `▸ LOAD ${transmissions.length - 3} OLDER TRANSMISSIONS`}
            </button>
          </div>
        )}
      </section>

      {/* ---------- FEATURE ARTICLES ---------- */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <motion.h2
          initial={{ x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="neon-amber mb-8 font-mono text-2xl font-bold tracking-[0.15em] text-amber sm:text-3xl"
        >
          {"// FEATURE ARTICLES"}
        </motion.h2>
        {visibleFeatures.map((p) => (
          <PostArticle key={p.slug} post={p} />
        ))}
        {features.length > 3 && (
          <div className="mt-2 text-center">
            <button
              onClick={() => setShowAllFeatures((v) => !v)}
              className="font-mono text-xs tracking-[0.25em] text-amber transition-colors hover:text-cream"
            >
              {showAllFeatures
                ? "▮ COLLAPSE ARCHIVE ▮"
                : `▸ LOAD ${features.length - 3} OLDER FEATURES`}
            </button>
          </div>
        )}
      </section>

      {/* ---------- FEED ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <motion.h2
          initial={{ x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 font-mono text-xs tracking-[0.3em] text-mute"
        >
          {"// THE FEED"}
        </motion.h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {biscuits.map((b, i) => (
            <BiscuitCard key={b.slug} biscuit={b} index={i} />
          ))}
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-line py-12 text-center font-mono text-xs text-mute">
        <p className="tracking-[0.2em]">B1SCU1TK1D — AN ARCHIVE OF COOL BISCUITS</p>
        <p className="mt-3 text-amber/70">
          send biscuits → w1d0wm4k3r4g3nt@b1scu1tk1d.com
        </p>
      </footer>
    </main>
  );
}
