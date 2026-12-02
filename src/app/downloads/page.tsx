"use client";

import { motion } from "motion/react";
import { MagikDownload } from "@/components/magik-download";
import {
  downloads,
  CATEGORY_LABEL,
  CATEGORY_COLOR,
  type Download,
} from "@/lib/downloads";

function DownloadCard({ d, index }: { d: Download; index: number }) {
  return (
    <motion.div
      initial={{ y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="card-hud group relative flex flex-col gap-3 rounded-xl border border-line bg-panel/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-elevated/80"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`font-mono text-[11px] tracking-[0.22em] ${CATEGORY_COLOR[d.category]}`}
        >
          {CATEGORY_LABEL[d.category]}
        </span>
        <a
          href={d.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-cyan underline-offset-4 hover:underline"
        >
          DOWNLOAD ↗
        </a>
      </div>

      <h3 className="text-lg font-semibold leading-tight tracking-tight text-cream transition-colors duration-300 group-hover:text-cyan">
        {d.name}
      </h3>

      <p className="text-sm leading-relaxed text-prose">{d.tagline}</p>

      {d.source && (
        <a
          href={d.source}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-3 font-mono text-[11px] text-amber/90 underline-offset-4 hover:underline"
        >
          SOURCE / DOCS ↗
        </a>
      )}
    </motion.div>
  );
}

export default function DownloadsPage() {
  return (
    <main id="main" className="relative">
      {/* ---------- HEADER ---------- */}
      <section className="relative flex min-h-[42vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="amber-glow absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px animate-scan-sweep bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="neon-cyan font-mono text-xs tracking-[0.5em] text-cyan"
        >
          {"[ // DOWNLOADS ]"}
        </motion.p>

        <motion.h1
          initial={{ y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="neon-amber mt-6 text-5xl font-bold leading-none tracking-tighter text-cream sm:text-6xl"
        >
          Stuff worth <span className="text-amber">grabbing.</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 font-mono text-sm text-prose"
        >
          Free tools — built here and borrowed from the good corners of the internet.
        </motion.p>

        <motion.a
          href="/"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 font-mono text-xs tracking-[0.3em] text-amber underline-offset-4 hover:underline"
        >
          ← BACK HOME
        </motion.a>
      </section>

      {/* ---------- FEATURED: AGENT SETUP GUIDE ---------- */}
      <section id="agent-setup" aria-labelledby="agent-setup-title" className="mx-auto max-w-6xl scroll-mt-8 px-6 pt-16 pb-4">
        <div className="overflow-hidden rounded-xl border border-cyan/40 bg-panel/80 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 font-mono text-[11px] tracking-[0.2em] sm:px-8">
            <span className="text-cyan">{"// FEATURED — BUILD YOUR OWN"}</span>
            <span className="text-amber">01 / FREE PDF</span>
          </div>
          <div className="p-6 sm:p-8">
            <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-mute">STAND UP A HERMES AGENT, PROPERLY</p>
            <h2 id="agent-setup-title" className="neon-cyan text-4xl font-bold tracking-tight text-cream sm:text-5xl">Agent Setup Guide <span className="text-amber">(PDF)</span></h2>
            <p className="mt-5 text-base leading-relaxed text-cream">The complete build protocol for configuring a Hermes agent.</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">Identity (SOUL), what it automates, your systems, and the handback checklist — every step for standing up an agent that actually holds its shape.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/downloads/agent-setup.pdf" className="inline-flex min-h-12 items-center justify-center rounded-md bg-cyan px-5 py-3 font-mono text-xs font-semibold text-ink transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">Download the PDF ↓</a>
              <a href="https://hermes-agent.nousresearch.com/docs" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-cyan/40 px-5 py-3 font-mono text-xs text-cyan transition-colors hover:bg-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">Hermes docs ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FEATURED: MAGIK TERMINAL ---------- */}
      <MagikDownload />

      {/* ---------- THE TOOLBOX ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <motion.h2
          initial={{ x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 font-mono text-xs tracking-[0.3em] text-mute"
        >
          {"// THE TOOLBOX"}
        </motion.h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((d, i) => (
            <DownloadCard key={d.slug} d={d} index={i} />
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
