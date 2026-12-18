import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AudioLines,
  BadgeDollarSign,
  ChevronRight,
  Disc3,
  Mail,
  Music2,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";
import { beatStoreRules, beatStoreTracks } from "../../data/beatStore";

const statusStyles = {
  preview: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  concept: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  reserved: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  sold: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function BeatStore() {
  const [selectedId, setSelectedId] = useState(beatStoreTracks[0]?.id);

  const selectedBeat = useMemo(() => {
    return beatStoreTracks.find((track) => track.id === selectedId);
  }, [selectedId]);

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Beat Store"
        title="Heavens Gates Sound Market"
        subtitle="A public catalog for beats, trailer music, character themes, and licensing inquiries connected to the Heavens Gates Multiverse."
      />

      <section className="rounded-sm border border-border/50 bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <Disc3 className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Beat Store Foundation
              </span>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                Lease the sound.
                <span className="block text-primary">
                  Protect the ownership.
                </span>
              </h2>

              <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
                This is the public-facing beat catalog for Heavens Gates music,
                trailer sounds, character themes, and future licensing. Each
                track can be used for preview, inquiry, promo placement, or
                later checkout integration.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${beatStoreRules.contactEmail}?subject=Beat License Inquiry - Heavens Gates`}
                className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
              >
                <Mail className="w-4 h-4" />
                Request License
              </a>

              <a
                href="#beat-catalog"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-secondary px-4 py-2 text-xs font-heading uppercase tracking-wide text-foreground hover:border-primary/40 transition-colors"
              >
                <Music2 className="w-4 h-4" />
                Browse Beats
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/15 via-secondary to-background p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-border/50">
            <div className="grid grid-cols-2 gap-3">
              <StatBox label="Tracks Listed" value={beatStoreTracks.length} />
              <StatBox label="Store Mode" value="Catalog" />
              <StatBox label="Checkout" value="Inquiry" />
              <StatBox label="Rights" value="Protected" />
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/10 p-4">
              <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
                Ownership Rule
              </p>

              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {beatStoreRules.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {selectedBeat && <FeaturedBeat beat={selectedBeat} />}

      <section id="beat-catalog" className="space-y-4">
        <div className="flex items-center gap-2">
          <AudioLines className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            Beat Catalog
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {beatStoreTracks.map((beat, index) => (
            <BeatCard
              key={beat.id}
              beat={beat}
              index={index}
              selected={beat.id === selectedId}
              onSelect={() => setSelectedId(beat.id)}
            />
          ))}
        </div>
      </section>

      <section className="rounded-sm border border-border/50 bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            License Protection
          </h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          This catalog is built as a licensing front door. Basic and premium
          leases can be automated later. Exclusive rights should stay manual
          until the paperwork, payment, and ownership terms are locked.
        </p>
      </section>
    </div>
  );
}

function FeaturedBeat({ beat }) {
  return (
    <motion.section
      key={beat.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-primary/30 bg-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-h-[360px] bg-gradient-to-br from-background via-secondary to-primary/20 border-b lg:border-b-0 lg:border-r border-border/50 flex items-center justify-center p-6">
          <div className="w-full max-w-sm text-center">
            <div className="aspect-[4/5] rounded-sm border border-border/50 bg-background/70 overflow-hidden flex items-center justify-center p-3">
              {beat.coverImage ? (
                <img
                  src={beat.coverImage}
                  alt={beat.title}
                  className="max-w-full max-h-full object-contain object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Disc3 className="w-16 h-16 text-primary/30" />
                </div>
              )}
            </div>

            <div className="mt-4">
              {beat.audioUrl ? (
                <audio controls src={beat.audioUrl} className="w-full" />
              ) : (
                <div className="rounded-sm border border-border/50 bg-background/60 p-4">
                  <PlayCircle className="w-8 h-8 text-primary mx-auto" />
                  <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground mt-2">
                    Audio Preview Slot
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Add MP3 path when the preview file is ready.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
              {beat.producer}
            </span>

            <span
              className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase ${
                statusStyles[beat.status] || statusStyles.concept
              }`}
            >
              {beat.status}
            </span>
          </div>

          <div>
            <h2 className="font-heading text-3xl font-bold">{beat.title}</h2>

            <p className="text-xs text-primary font-heading tracking-wide uppercase mt-2">
              {beat.bpm} BPM · {beat.key}
            </p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {beat.description}
          </p>

          <InfoBlock label="Best Use" value={beat.bestUse} />
          <InfoBlock label="Mood" value={beat.mood} />

          <div>
            <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground mb-2">
              Tags
            </p>

            <div className="flex flex-wrap gap-2">
              {beat.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2 py-1 rounded-sm bg-secondary border border-border text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {beat.licenseTiers.map((tier) => (
              <LicenseTier key={tier.name} tier={tier} />
            ))}
          </div>

          <a
            href={`mailto:${beatStoreRules.contactEmail}?subject=Beat License Inquiry - ${encodeURIComponent(
              beat.title
            )}`}
            className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
          >
            <BadgeDollarSign className="w-4 h-4" />
            Request This Beat
          </a>
        </div>
      </div>
    </motion.section>
  );
}

function BeatCard({ beat, index, selected, onSelect }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      onClick={onSelect}
      className={`text-left rounded-sm border bg-card overflow-hidden transition-all ${
        selected
          ? "border-primary/50 bg-primary/5"
          : "border-border/50 hover:border-primary/40"
      }`}
    >
      <div className="aspect-[4/5] bg-background overflow-hidden border-b border-border/50 flex items-center justify-center p-3">
        {beat.coverImage ? (
          <img
            src={beat.coverImage}
            alt={beat.title}
            className="max-w-full max-h-full object-contain object-top transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Disc3 className="w-12 h-12 text-primary/30" />
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-bold">{beat.title}</h3>
            <p className="text-xs text-primary font-heading tracking-wide uppercase mt-1">
              {beat.bpm} BPM · {beat.key}
            </p>
          </div>

          <span
            className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase shrink-0 ${
              statusStyles[beat.status] || statusStyles.concept
            }`}
          >
            {beat.status}
          </span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {beat.description}
        </p>

        <p className="inline-flex items-center gap-1 text-[10px] font-heading uppercase tracking-widest text-primary">
          View License Options
          <ChevronRight className="w-3 h-3" />
        </p>
      </div>
    </motion.button>
  );
}

function LicenseTier({ tier }) {
  return (
    <div className="rounded-sm border border-border/50 bg-background/40 p-3">
      <p className="font-heading text-sm font-bold">{tier.name}</p>
      <p className="font-heading text-xl text-primary mt-1">{tier.price}</p>
      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
        {tier.terms}
      </p>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="rounded-sm border border-border/50 bg-background/50 p-4">
      <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </p>
      <p className="font-heading text-xl font-bold mt-1">{value}</p>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-sm border border-border/50 bg-background/40 p-3">
      <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </p>
      <p className="text-sm text-foreground mt-1 leading-relaxed">{value}</p>
    </div>
  );
}