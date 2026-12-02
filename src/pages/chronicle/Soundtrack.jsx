import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Music2,
  Mic2,
  Disc3,
  Radio,
  FileText,
  ShieldCheck,
  Headphones,
  ChevronRight,
  Users,
  Clock,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";

const vaultStats = [
  { label: "Artists", value: "3 Core" },
  { label: "Producers", value: "2 Active" },
  { label: "Albums", value: "3 Books" },
  { label: "Ownership", value: "Protected" },
];

const musicLanes = [
  {
    id: "artists",
    title: "Artists",
    eyebrow: "Roster",
    icon: Mic2,
    description:
      "The voices and faces of the Heavens Gates sound: raw testimony, old-soul vocals, and legacy-building performance.",
    items: [
      {
        name: "Lil Gangsta",
        role: "Street Fire / Lead Male Artist",
        note: "Raw pressure redirected into discipline, ownership, and sound.",
      },
      {
        name: "Sarah Rae",
        role: "Old-Soul Vocalist",
        note: "Spiritual gravity, pain, softness, and frequency in human form.",
      },
      {
        name: "Barry Parker",
        role: "Narrator / Founder Voice",
        note: "Spoken-word intros, doctrine, prison memory, and empire vision.",
      },
    ],
  },
  {
    id: "producers",
    title: "Production",
    eyebrow: "Sound Architecture",
    icon: SlidersHorizontal,
    description:
      "The sonic foundation: haunting piano, low bass, Southern atmosphere, studio engineering, and frequency control.",
    items: [
      {
        name: "Freek Setter",
        role: "Producer / Frequency Setter",
        note: "Gadsden-born atmosphere: low-end, dark melody, tension, and motion.",
      },
      {
        name: "Asad Jones",
        role: "Chief Engineer",
        note: "The hidden center keeping sessions clean, mixed, filed, and protected.",
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    eyebrow: "Book Soundtracks",
    icon: Disc3,
    description:
      "Each book should eventually carry a soundtrack lane, giving the novel series its own musical shadow.",
    items: [
      {
        name: "Book One: The Known Beginning",
        role: "Origin Soundtrack",
        note: "Barry’s return, first stain, Columbia pressure, and the birth of Heavens Gates.",
      },
      {
        name: "Book Two: The Heavens Rising",
        role: "Expansion Soundtrack",
        note: "The machine notices the empire, distribution pressure rises, and the sound matures.",
      },
      {
        name: "Book Three: Blood Frequency",
        role: "Legacy Soundtrack",
        note: "Blood memory, ancestral truth, Jamila’s rise, and open war for ownership.",
      },
    ],
  },
  {
    id: "ownership",
    title: "Publishing & Ownership",
    eyebrow: "Protection Layer",
    icon: ShieldCheck,
    description:
      "Every song, hook, beat, session file, split sheet, and release note needs a paper trail before public movement.",
    items: [
      {
        name: "Split Sheets",
        role: "Required",
        note: "Every creator’s share should be recorded before release or monetization.",
      },
      {
        name: "Master Ownership",
        role: "Protected Asset",
        note: "The recording belongs in the empire archive, not scattered across platforms.",
      },
      {
        name: "Publishing Notes",
        role: "Writer Protection",
        note: "Lyrics, hooks, melodies, and writer percentages must stay trackable.",
      },
    ],
  },
];

const tracks = [
  {
    title: "Known Beginning",
    artist: "Barry Parker",
    project: "Book One Soundtrack",
    type: "Spoken Word / Intro",
    status: "concept",
    mood: "origin, prison memory, empire vision",
    note: "The opening narration that frames Heavens Gates as infrastructure, not vanity.",
  },
  {
    title: "Too Much Fire",
    artist: "Lil Gangsta",
    project: "Book One Soundtrack",
    type: "Street Testimony",
    status: "concept",
    mood: "raw, urgent, disciplined rage",
    note: "A record built around youthful pressure being redirected before it destroys him.",
  },
  {
    title: "Old Soul Frequency",
    artist: "Sarah Rae",
    project: "Book One Soundtrack",
    type: "Soul / Vocal Lead",
    status: "concept",
    mood: "pain, grace, spiritual weight",
    note: "Sarah Rae’s signature record: overlooked by Slim Mac, recognized by Barry.",
  },
  {
    title: "Gadsden Bassline",
    artist: "Freek Setter",
    project: "Book Two Soundtrack",
    type: "Producer Theme",
    status: "concept",
    mood: "low bass, dark piano, hypnotic space",
    note: "The production identity for Freek Setter’s entrance into the empire.",
  },
  {
    title: "Blood Frequency",
    artist: "Sarah Rae / Barry Parker",
    project: "Book Three Soundtrack",
    type: "Theme Record",
    status: "concept",
    mood: "ancestral, cinematic, heavy",
    note: "The title-track energy for Book Three: legacy, blood memory, and revelation.",
  },
];

const sessions = [
  {
    title: "Session Intake",
    icon: FileText,
    description:
      "Every session starts with song title, contributors, producer, engineer, date, project, and ownership notes.",
  },
  {
    title: "Studio Files",
    icon: Headphones,
    description:
      "Raw vocals, stems, mix files, masters, cover art, and notes should live in one clean project folder.",
  },
  {
    title: "Release Readiness",
    icon: Radio,
    description:
      "A song is not ready until credits, publishing, visuals, captions, and rollout notes are accounted for.",
  },
];

const statusColors = {
  concept: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  demo: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  recorded: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  released: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
};

export default function Soundtrack() {
  const [selectedTrack, setSelectedTrack] = useState(tracks[0]);

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Music Vault"
        title="Heavens Gates Soundtrack"
        subtitle="Artists, producers, book soundtracks, studio sessions, publishing notes, and ownership protection for the Heavens Gates music empire."
      />

      <section className="rounded-sm border border-border/50 bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 md:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <Music2 className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Build the Sound Before the Release
              </span>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                The music is not just soundtrack.
                <span className="block text-primary">It is evidence.</span>
              </h2>

              <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
                This vault organizes the sound of Heavens Gates as an asset:
                artists, records, producers, session files, publishing, masters,
                and book-connected projects. The goal is simple: create the
                music, protect the ownership, and move like a real label.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/15 via-secondary to-background p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-border/50">
            <div className="grid grid-cols-2 gap-3">
              {vaultStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-sm border border-border/50 bg-background/50 p-4"
                >
                  <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="font-heading text-2xl font-bold mt-1">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/10 p-4">
              <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
                Current Mission
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Build the catalog structure first. Then every lyric, beat,
                hook, session, and release can be filed into the right lane.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="font-heading text-lg tracking-wide uppercase">
              Music Empire Lanes
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {musicLanes.map((lane, index) => (
              <MusicLane key={lane.id} lane={lane} index={index} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Disc3 className="w-4 h-4 text-primary" />
            <h3 className="font-heading text-lg tracking-wide uppercase">
              Track Concepts
            </h3>
          </div>

          <div className="rounded-sm border border-border/50 bg-card overflow-hidden">
            <div className="divide-y divide-border/50">
              {tracks.map((track) => (
                <button
                  key={track.title}
                  onClick={() => setSelectedTrack(track)}
                  className={`w-full text-left p-4 hover:bg-primary/5 transition-all ${
                    selectedTrack.title === track.title ? "bg-primary/10" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                      <Music2 className="w-5 h-5 text-primary" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-heading text-base font-bold">
                            {track.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {track.artist} · {track.project}
                          </p>
                        </div>

                        <span
                          className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase shrink-0 ${
                            statusColors[track.status] || statusColors.concept
                          }`}
                        >
                          {track.status}
                        </span>
                      </div>

                      <p className="text-xs text-primary font-heading tracking-wide uppercase mt-2">
                        {track.type}
                      </p>
                    </div>

                    <ChevronRight className="w-4 h-4 text-primary/40 mt-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedTrack && <TrackFocus track={selectedTrack} />}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            Session Workflow
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sessions.map((session) => {
            const Icon = session.icon;

            return (
              <div
                key={session.title}
                className="rounded-sm border border-border/50 bg-card p-5"
              >
                <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                <h4 className="font-heading text-lg font-bold mt-4">
                  {session.title}
                </h4>

                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {session.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-sm border border-border/50 bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            Ownership Rule
          </h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          No song should leave the vault without a title, creator list,
          producer credit, engineer credit, writer split notes, master file
          location, release status, and project assignment. The music is art,
          but the archive is protection.
        </p>
      </section>
    </div>
  );
}

function MusicLane({ lane, index }) {
  const Icon = lane.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-sm border border-border/50 bg-card overflow-hidden"
    >
      <div className="p-5 border-b border-border/50 bg-secondary/30">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-primary" />
          </div>

          <div>
            <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
              {lane.eyebrow}
            </p>
            <h3 className="font-heading text-xl font-bold mt-1">
              {lane.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {lane.description}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {lane.items.map((item) => (
          <div
            key={`${lane.id}-${item.name}`}
            className="rounded-sm border border-border/50 bg-background/40 p-4"
          >
            <p className="font-heading text-sm font-bold">{item.name}</p>
            <p className="text-[10px] text-primary font-heading tracking-wide uppercase mt-1">
              {item.role}
            </p>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function TrackFocus({ track }) {
  return (
    <motion.div
      key={track.title}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-primary/30 bg-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
            Selected Track Concept
          </p>
          <h3 className="font-heading text-2xl font-bold mt-1">
            {track.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {track.artist} · {track.project}
          </p>
        </div>

        <span
          className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase shrink-0 ${
            statusColors[track.status] || statusColors.concept
          }`}
        >
          {track.status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <InfoBlock label="Type" value={track.type} />
        <InfoBlock label="Mood" value={track.mood} />
      </div>

      <div className="mt-4 p-4 border-l-2 border-primary/40 bg-primary/5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {track.note}
        </p>
      </div>
    </motion.div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-sm border border-border/50 bg-background/40 p-3">
      <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </p>
      <p className="text-sm text-foreground mt-1">{value}</p>
    </div>
  );
}