import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Clapperboard,
  Film,
  Music2,
  PlayCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";

const statusStyles = {
  concept: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "in production": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  ready: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  released: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
};

const campaignStats = [
  { label: "Campaign", value: "60-Second Files" },
  { label: "Current Mode", value: "Trailer Room" },
  { label: "Spoiler Rule", value: "Protected" },
  { label: "Traffic Target", value: "Book Library" },
];

const promoEpisodes = [
    {
    id: "hg-promo-000",
    episode: "000",
    title: "Heaven's Gates",
    type: "Official Song Promo",
    status: "released",
    duration: "36 seconds",
    format: "Vertical social video",
    characters: [
      "Heavens Gates Music Group",
      "Urban Guerillaz Beats & Production",
    ],
    sourceTool: "Original poem / music remix",
    destination: "/soundtrack",
    videoUrl: "/videos/promos/HG_Heavens_Gates_Remix_Promo_web.mp4",
    hook:
      "A remix built from a poem written years ago during incarceration at Kershaw and later brought to life through music.",
    purpose:
      "Establish the emotional origin of the Heavens Gates movement and show that the Multiverse is rooted in real transformation, memory, survival, and fulfillment.",
    caption:
      "Written in confinement. Reborn through music. Heaven's Gates was never just a title.",
  },
  {
    id: "hg-promo-001",
    episode: "001",
    title: "Before the Laugh",
    type: "Conflict Teaser",
    status: "in production",
    duration: "15-30 seconds",
    format: "Vertical 9:16",
    characters: ["Barry Parker", "Slim Mac"],
    sourceTool: "Scene Command Engine",
    destination: "/books",
    hook:
      "Barry speaks on how industry giants and local gangsters tried to take Heavens Gates down.",
    purpose:
      "Set up the pressure around Heavens Gates without revealing the deeper book conflict.",
    caption:
      "They tried to break the gates before they understood what was behind them.",
    videoUrl: "",
  },
  {
    id: "hg-promo-002",
    episode: "002",
    title: "The Builder Laughs Last",
    type: "Two Character Scene",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Barry Parker", "Makaila Hill Parker"],
    sourceTool: "Scene Command Engine",
    destination: "/books",
    hook:
      "Barry and Makaila laugh after surviving pressure that was meant to break the structure.",
    purpose:
      "Show chemistry, strategy, and quiet victory without exposing the book contents.",
    caption:
      "Pressure did not break them. It organized them.",
    videoUrl: "",
  },
  {
    id: "hg-promo-003",
    episode: "003",
    title: "Enter Heavens Gates",
    type: "World Invitation",
    status: "concept",
    duration: "10-20 seconds",
    format: "Vertical 9:16",
    characters: ["Barry Parker", "Makaila Hill Parker", "Book Covers"],
    sourceTool: "Scene Command Engine",
    destination: "/books",
    hook:
      "A closing invitation that points viewers toward the books and the larger Multiverse.",
    purpose:
      "Push viewers toward Book One while preserving mystery.",
    caption:
      "The music was only the signal. The real story lives behind the gates.",
    videoUrl: "",
  },
  {
    id: "hg-promo-004",
    episode: "004",
    title: "Barry Parker: The Builder",
    type: "Character Teaser",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Barry Parker"],
    sourceTool: "Scene Command Engine",
    destination: "/characters",
    hook:
      "Barry Parker is introduced as a founder, strategist, and builder of infrastructure.",
    purpose:
      "Make the audience curious about Barry without summarizing his story.",
    caption:
      "He was not chasing fame. He was building infrastructure.",
    videoUrl: "",
  },
  {
    id: "hg-promo-005",
    episode: "005",
    title: "Makaila: The Paper Shield",
    type: "Character Teaser",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Makaila Hill Parker"],
    sourceTool: "Scene Command Engine",
    destination: "/characters",
    hook:
      "Makaila is introduced as the strategy, paperwork, and protection layer of Heavens Gates.",
    purpose:
      "Show that the empire survives because somebody understands the paperwork.",
    caption:
      "Some people fight with noise. Makaila fought with structure.",
    videoUrl: "",
  },
  {
    id: "hg-promo-006",
    episode: "006",
    title: "Lil Gangsta: Too Much Fire",
    type: "Character Teaser",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Lil Gangsta"],
    sourceTool: "Scene Command Engine",
    destination: "/characters",
    hook:
      "Lil Gangsta is introduced as raw street fire that needs a forge before it burns out.",
    purpose:
      "Create interest around the artist without revealing his full arc.",
    caption:
      "Too much fire. Not enough forge.",
    videoUrl: "",
  },
  {
    id: "hg-promo-007",
    episode: "007",
    title: "Sarah Rae: Old Soul Frequency",
    type: "Character Teaser",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Sarah Rae"],
    sourceTool: "Scene Command Engine",
    destination: "/characters",
    hook:
      "Sarah Rae is introduced as a voice carrying pain, grace, and spiritual gravity.",
    purpose:
      "Sell the emotional sound of Heavens Gates without revealing story turns.",
    caption:
      "Some voices sing. Some voices remember.",
    videoUrl: "",
  },
  {
    id: "hg-promo-008",
    episode: "008",
    title: "Slim Mac: The Local Gatekeeper",
    type: "Antagonist Teaser",
    status: "concept",
    duration: "30-60 seconds",
    format: "Vertical 9:16",
    characters: ["Slim Mac"],
    sourceTool: "Scene Command Engine",
    destination: "/characters",
    hook:
      "Slim Mac is introduced as the local gatekeeper who mistakes control for power.",
    purpose:
      "Show the first layer of opposition without making him bigger than the world.",
    caption:
      "He wanted the gate. He never understood the kingdom.",
    videoUrl: "",
  },
];

const productionSteps = [
  {
    title: "Scene Command",
    icon: Clapperboard,
    text:
      "Build the no-spoiler prompt using registered character assets and protected story rules.",
    linkType: "internal-dev",
    href: "/scene-command",
    cta: "Open Local Tool",
  },
  {
    title: "Kling Clip",
    icon: Video,
    text:
      "Upload the clay image, paste the prompt, and generate a short motion clip.",
    linkType: "external",
    href: "https://klingai.com",
    cta: "Open Kling",
  },
  {
    title: "CapCut Edit",
    icon: Film,
    text:
      "Add beat, captions, voiceover, book cover, and final call-to-action.",
    linkType: "manual",
    href: "",
    cta: "Edit Final Promo",
  },
  {
    title: "Traffic Drop",
    icon: Radio,
    text:
      "Post to Facebook, YouTube Shorts, and route viewers back to the Book Library.",
    linkType: "internal",
    href: "/books",
    cta: "View Book Library",
  },
];

export default function PromoVideos() {
  const defaultPromoId =
    promoEpisodes.find((episode) => episode.id === "hg-promo-000")?.id ||
    promoEpisodes[0]?.id;

  const [selectedId, setSelectedId] = useState(defaultPromoId);

  const selectedEpisode = useMemo(() => {
    return promoEpisodes.find((episode) => episode.id === selectedId);
  }, [selectedId]);

  const releasedCount = promoEpisodes.filter(
    (episode) => episode.status === "released"
  ).length;

  const activeCount = promoEpisodes.filter(
    (episode) =>
      episode.status === "in production" || episode.status === "ready"
  ).length;

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Trailer Room"
        title="Heavens Gates Promo Videos"
        subtitle="A no-spoiler media room for trailers, character teasers, soundtrack clips, and 60-second Multiverse files that drive viewers back to the books."
      />

      <section className="rounded-sm border border-border/50 bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 md:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <PlayCircle className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Public Trailer Room
              </span>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                Sell the world.
                <span className="block text-primary">
                  Protect the pages.
                </span>
              </h2>

              <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
                The Trailer Room is where finished promo clips live after they
                are created through the private Scene Command workflow. Every
                video should create curiosity, introduce the world, and guide
                visitors toward the Book Library.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/books"
                className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
              >
                <BookOpen className="w-4 h-4" />
                Enter Book Library
              </Link>

              <Link
                to="/soundtrack"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-secondary px-4 py-2 text-xs font-heading uppercase tracking-wide text-foreground hover:border-primary/40 transition-colors"
              >
                <Music2 className="w-4 h-4" />
                Hear the Soundtrack
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/15 via-secondary to-background p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-border/50">
            <div className="grid grid-cols-2 gap-3">
              {campaignStats.map((stat) => (
                <StatBox key={stat.label} label={stat.label} value={stat.value} />
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <StatBox label="Released" value={releasedCount} />
              <StatBox label="Active" value={activeCount} />
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/10 p-4">
              <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
                Campaign Rule
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Do not summarize the books. Use video to open a door, then let
                the books carry the full story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {selectedEpisode && (
        <FeaturedEpisode episode={selectedEpisode} />
      )}

      <section className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-6">
        <div className="space-y-4">
          <PanelTitle icon={Sparkles} title="60-Second Multiverse Files" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {promoEpisodes.map((episode, index) => (
              <EpisodeCard
                key={episode.id}
                episode={episode}
                index={index}
                selected={episode.id === selectedId}
                onSelect={() => setSelectedId(episode.id)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <PanelTitle icon={ShieldCheck} title="Production Workflow" />

          <div className="space-y-3">
            {productionSteps.map((step, index) => (
              <WorkflowCard key={step.title} step={step} index={index} />
            ))}
          </div>

          <section className="rounded-sm border border-border/50 bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="font-heading text-lg tracking-wide uppercase">
                Traffic Rule
              </h3>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Every promo should end with one clear destination: the Book
              Library. The videos build attention, but the books are the heart
              of the Multiverse.
            </p>

            <Link
              to="/books"
              className="inline-flex items-center gap-2 mt-4 text-xs font-heading uppercase tracking-wide text-primary hover:text-primary/80"
            >
              Go to Book Library
              <ChevronRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
      </section>
    </div>
  );
}

function FeaturedEpisode({ episode }) {
  return (
    <motion.section
      key={episode.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-primary/30 bg-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-h-[320px] bg-gradient-to-br from-background via-secondary to-primary/20 border-b lg:border-b-0 lg:border-r border-border/50 flex items-center justify-center p-6">
          {episode.videoUrl ? (
            <video
              src={episode.videoUrl}
              controls
              className="w-full h-full max-h-[520px] rounded-sm object-cover"
            />
          ) : (
            <div className="text-center max-w-sm">
              <div className="w-20 h-20 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center mx-auto">
                <PlayCircle className="w-10 h-10 text-primary" />
              </div>

              <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary mt-5">
                Video Slot
              </p>

              <h3 className="font-heading text-2xl font-bold mt-2">
                Clip Not Uploaded Yet
              </h3>

              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                Once the final Kling / CapCut export is ready, this card can
                point to the finished promo video.
              </p>
            </div>
          )}
        </div>

        <div className="p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
              Episode {episode.episode}
            </span>

            <span
              className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase ${
                statusStyles[episode.status] || statusStyles.concept
              }`}
            >
              {episode.status}
            </span>
          </div>

          <div>
            <h2 className="font-heading text-3xl font-bold">
              {episode.title}
            </h2>

            <p className="text-xs text-primary font-heading tracking-wide uppercase mt-2">
              {episode.type} · {episode.duration} · {episode.format}
            </p>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {episode.hook}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoBlock label="Purpose" value={episode.purpose} />
            <InfoBlock label="Source Tool" value={episode.sourceTool} />
          </div>

          <div>
            <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground mb-2">
              Characters / Assets
            </p>

            <div className="flex flex-wrap gap-2">
              {episode.characters.map((character) => (
                <span
                  key={character}
                  className="text-[11px] px-2 py-1 rounded-sm bg-secondary border border-border text-foreground"
                >
                  {character}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 border-l-2 border-primary/40 bg-primary/5">
            <p className="font-heading text-[10px] tracking-widest uppercase text-primary mb-2">
              Caption Line
            </p>
            <p className="font-prose text-base italic text-foreground">
              “{episode.caption}”
            </p>
          </div>

          <Link
            to={episode.destination}
            className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
          >
            Continue Into the Archive
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

function EpisodeCard({ episode, index, selected, onSelect }) {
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
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
              Episode {episode.episode}
            </p>

            <h3 className="font-heading text-lg font-bold mt-1">
              {episode.title}
            </h3>
          </div>

          <span
            className={`text-[9px] px-2 py-0.5 rounded-sm border font-heading uppercase shrink-0 ${
              statusStyles[episode.status] || statusStyles.concept
            }`}
          >
            {episode.status}
          </span>
        </div>

        <p className="text-xs text-primary font-heading tracking-wide uppercase">
          {episode.type}
        </p>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {episode.hook}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {episode.characters.slice(0, 3).map((character) => (
            <span
              key={character}
              className="text-[10px] px-2 py-0.5 rounded-sm bg-secondary border border-border text-muted-foreground"
            >
              {character}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function WorkflowCard({ step, index }) {
  const Icon = step.icon;

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-sm border border-border/50 bg-card p-5 hover:border-primary/40 hover:bg-primary/5 transition-all"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-primary" />
        </div>

        <div className="min-w-0">
          <p className="font-heading text-base font-bold">{step.title}</p>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {step.text}
          </p>

          <p className="inline-flex items-center gap-1 mt-3 text-[10px] font-heading uppercase tracking-widest text-primary">
            {step.cta}
            <ChevronRight className="w-3 h-3" />
          </p>

          {step.linkType === "internal-dev" && !import.meta.env.DEV && (
            <p className="text-[10px] text-muted-foreground mt-2">
              Private production tool. Not available to public visitors.
            </p>
          )}

          {step.linkType === "manual" && (
            <p className="text-[10px] text-muted-foreground mt-2">
              Manual editing step after clips are generated.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );

  if (step.linkType === "internal-dev" && import.meta.env.DEV) {
    return (
      <Link to={step.href} className="block">
        {cardContent}
      </Link>
    );
  }

  if (step.linkType === "internal") {
    return (
      <Link to={step.href} className="block">
        {cardContent}
      </Link>
    );
  }

  if (step.linkType === "external" && step.href) {
    return (
      <a
        href={step.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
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

function PanelTitle({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      <h3 className="font-heading text-lg tracking-wide uppercase">
        {title}
      </h3>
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