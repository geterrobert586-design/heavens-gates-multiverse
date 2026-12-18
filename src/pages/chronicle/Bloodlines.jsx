import React, { useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Crown,
  Music2,
  Building2,
  ShieldAlert,
  Eye,
  GitBranch,
  Users,
  ChevronRight,
  X,
} from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";

const roleColors = {
  protagonist: "text-primary border-primary/30 bg-primary/10",
  antagonist: "text-red-400 border-red-400/30 bg-red-400/10",
  ally: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  neutral: "text-muted-foreground border-border bg-secondary",
  legacy: "text-purple-400 border-purple-400/30 bg-purple-400/10",
};

const statusColors = {
  active: "bg-emerald-500/20 text-emerald-400",
  deceased: "bg-red-500/20 text-red-400",
  unknown: "bg-yellow-500/20 text-yellow-400",
  legacy: "bg-purple-500/20 text-purple-400",
};

const characterOrder = [
  "char-barry-parker",
  "char-makaila-hill-parker",
  "char-lil-gangsta",
  "char-sarah-rae",
  "char-asad-jones",
  "char-jamila-parker",
  "char-freek-setter",
  "char-slim-mac",
  "char-rick-jefferson",
  "char-daniel-lemsky",
  "char-benjamin-lemsky",
  "char-alfred-wilson",
  "char-joann-parker",
  "char-solomon-gray",
  "char-jimmy",
];

const characterOrderMap = Object.fromEntries(
  characterOrder.map((id, index) => [id, index])
);

function sortCharacters(characters) {
  return [...characters].sort((a, b) => {
    const aOrder = characterOrderMap[a.canonical_id || a.id] ?? 999;
    const bOrder = characterOrderMap[b.canonical_id || b.id] ?? 999;

    if (aOrder !== bOrder) return aOrder - bOrder;

    return (a.name || "").localeCompare(b.name || "");
  });
}

const bloodlineLanes = [
  {
    id: "parker-family",
    eyebrow: "Bloodline",
    title: "Parker Family / Blood Memory",
    icon: Crown,
    description:
      "The family line, legacy carriers, hidden father-line, ancestral warning, and blood-memory current beneath the Heavens Gates story.",
    members: [
      "char-joann-parker",
      "char-solomon-gray",
      "char-barry-parker",
      "char-makaila-hill-parker",
      "char-jamila-parker",
      "char-jimmy",
    ],
  },
  {
    id: "heavens-gates",
    eyebrow: "Empire Structure",
    title: "Heavens Gates Music Group",
    icon: Music2,
    description:
      "The creative and business engine: artists, engineer, producer, strategist, executive protection, and ownership infrastructure.",
    members: [
      "char-barry-parker",
      "char-makaila-hill-parker",
      "char-lil-gangsta",
      "char-sarah-rae",
      "char-asad-jones",
      "char-freek-setter",
      "char-jamila-parker",
    ],
  },
  {
    id: "lemsky-machine",
    eyebrow: "Industry Pressure",
    title: "The Lemsky Machine",
    icon: Building2,
    description:
      "Distribution, capture, funding, boardroom pressure, corporate narrative control, and the larger machine surrounding independent ownership.",
    members: [
      "char-daniel-lemsky",
      "char-benjamin-lemsky",
      "char-slim-mac",
      "char-alfred-wilson",
    ],
  },
  {
    id: "law-pressure",
    eyebrow: "Compromised Badge",
    title: "Law Pressure / State Shadow",
    icon: ShieldAlert,
    description:
      "The badge, surveillance, paperwork leverage, selective pressure, and official machinery sitting too close to street business.",
    members: [
      "char-rick-jefferson",
      "char-slim-mac",
      "char-lil-gangsta",
      "char-makaila-hill-parker",
    ],
  },
  {
    id: "ancestral-root",
    eyebrow: "Hidden Current",
    title: "Ancestral Root / Dream Witness",
    icon: Eye,
    description:
      "The unseen spiritual memory moving under the plot: the old book, hidden father truth, ancestral warning, and blood frequency.",
    members: [
      "char-jimmy",
      "char-solomon-gray",
      "char-joann-parker",
      "char-barry-parker",
      "char-jamila-parker",
    ],
  },
];

const keyConnections = [
  {
    group: "Parker Bloodline",
    items: [
      {
        from: "char-joann-parker",
        to: "char-barry-parker",
        label: "Mother / Son",
        meaning: "JoAnn carries the family truth forward to Barry.",
      },
      {
        from: "char-solomon-gray",
        to: "char-barry-parker",
        label: "Hidden Father / Son",
        meaning: "Solomon is the concealed father-line beneath Barry’s awakening.",
      },
      {
        from: "char-barry-parker",
        to: "char-jamila-parker",
        label: "Father / Daughter",
        meaning: "Jamila represents the next-generation carrier of the structure.",
      },
      {
        from: "char-makaila-hill-parker",
        to: "char-jamila-parker",
        label: "Mother / Daughter",
        meaning: "Makaila trains the future through order, paperwork, and discipline.",
      },
      {
        from: "char-jimmy",
        to: "char-barry-parker",
        label: "Ancestral Witness",
        meaning: "Jimmy speaks through dream pressure and blood memory.",
      },
    ],
  },
  {
    group: "Heavens Gates Core",
    items: [
      {
        from: "char-barry-parker",
        to: "char-makaila-hill-parker",
        label: "Partner / Strategic Spine",
        meaning: "Barry builds the system; Makaila sharpens the paper, numbers, and protection.",
      },
      {
        from: "char-barry-parker",
        to: "char-lil-gangsta",
        label: "Mentor / Artist",
        meaning: "Raw street fire gets redirected into music, discipline, and ownership.",
      },
      {
        from: "char-barry-parker",
        to: "char-sarah-rae",
        label: "Executive / Artist",
        meaning: "Barry recognizes the deeper soul and frequency Slim Mac overlooked.",
      },
      {
        from: "char-barry-parker",
        to: "char-asad-jones",
        label: "Founder / Chief Engineer",
        meaning: "Asad becomes the hidden center and technical nervous system.",
      },
      {
        from: "char-freek-setter",
        to: "char-sarah-rae",
        label: "Frequency Collaborator",
        meaning: "Freek helps build the atmosphere around Sarah Rae’s old-soul voice.",
      },
    ],
  },
  {
    group: "Opposition Web",
    items: [
      {
        from: "char-slim-mac",
        to: "char-rick-jefferson",
        label: "Compromised Connection",
        meaning: "The local exploiter and the law-pressure lane sit too close together.",
      },
      {
        from: "char-daniel-lemsky",
        to: "char-slim-mac",
        label: "Purchased Enemy",
        meaning: "Slim Mac becomes useful to the larger machine after Barry refuses capture.",
      },
      {
        from: "char-daniel-lemsky",
        to: "char-benjamin-lemsky",
        label: "Father / Son",
        meaning: "Daniel represents capture; Benjamin represents the road and distribution channel.",
      },
      {
        from: "char-alfred-wilson",
        to: "char-daniel-lemsky",
        label: "Adjacent Machine Power",
        meaning: "Alfred shows the political and prison-economy tier behind social collapse.",
      },
      {
        from: "char-rick-jefferson",
        to: "char-makaila-hill-parker",
        label: "Observed / Investigated",
        meaning: "Makaila notices the pattern and turns suspicion into structure.",
      },
    ],
  },
];

export default function Bloodlines() {
  const [selectedId, setSelectedId] = useState(null);

  const { data: characters = [] } = useQuery({
    queryKey: ["characters"],
    queryFn: () => base44.entities.Character.list(),
    staleTime: 0,
    cacheTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const sortedCharacters = useMemo(
    () => sortCharacters(characters),
    [characters]
  );

  const characterMap = useMemo(() => {
    const map = Object.fromEntries(
      sortedCharacters.map((char) => [char.id, char])
    );

    for (const char of sortedCharacters) {
      if (char.canonical_id && !Object.hasOwn(map, char.canonical_id)) {
        map[char.canonical_id] = char;
      }
    }

    return map;
  }, [sortedCharacters]);

  const selectedCharacter = selectedId ? characterMap[selectedId] : null;

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Bloodline Map"
        title="Bloodlines & Power Connections"
        subtitle="Family, music, industry, law pressure, and ancestral memory moving through the Heavens Gates universe."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <StatCard label="Known Figures" value={sortedCharacters.length} />
        <StatCard label="Bloodline Lanes" value={bloodlineLanes.length} />
        <StatCard
          label="Mapped Connections"
          value={keyConnections.reduce((sum, group) => sum + group.items.length, 0)}
        />
        <StatCard label="Core Conflict" value="Ownership" />
      </div>

      {selectedCharacter && (
        <FocusPanel
          character={selectedCharacter}
          onClose={() => setSelectedId(null)}
        />
      )}

      <section className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-primary" />
            <h3 className="font-heading text-lg tracking-wide uppercase">
              Power Lanes
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {bloodlineLanes.map((lane, index) => (
              <LaneCard
                key={lane.id}
                lane={lane}
                characterMap={characterMap}
                onSelect={setSelectedId}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <h3 className="font-heading text-lg tracking-wide uppercase">
              Key Connections
            </h3>
          </div>

          <div className="space-y-4">
            {keyConnections.map((group) => (
              <ConnectionGroup
                key={group.group}
                group={group}
                characterMap={characterMap}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-sm border border-border/50 bg-card p-4">
      <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </p>
      <p className="font-heading text-2xl font-bold mt-1 text-foreground">
        {value}
      </p>
    </div>
  );
}

function LaneCard({ lane, characterMap, onSelect, index }) {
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
        {lane.members.map((id) => {
          const char = characterMap[id];

          return (
            <CharacterTile
              key={`${lane.id}-${id}`}
              character={char}
              fallbackId={id}
              onSelect={onSelect}
            />
          );
        })}
      </div>
    </motion.div>
  );
}

function CharacterTile({ character, fallbackId, onSelect }) {
  if (!character) {
    return (
      <div className="rounded-sm border border-border/50 bg-secondary/40 p-3 text-xs text-muted-foreground">
        Missing: {fallbackId}
      </div>
    );
  }

  return (
    <button
      onClick={() => onSelect(character.id)}
      className="text-left rounded-sm border border-border/50 bg-background/40 hover:border-primary/40 hover:bg-primary/5 transition-all overflow-hidden"
    >
      <div className="flex items-center gap-3 p-3">
        <div className="w-14 h-14 rounded-sm overflow-hidden bg-secondary border border-border/50 shrink-0">
          {character.image_url ? (
            <img
              src={character.image_url}
              alt={character.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary/30">
              <Users className="w-5 h-5" />
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="font-heading text-sm font-bold truncate">
            {character.name}
          </p>
          {character.alias && (
            <p className="text-[11px] text-muted-foreground italic truncate">
              "{character.alias}"
            </p>
          )}
          <div className="flex flex-wrap gap-1 mt-1.5">
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded-sm border font-heading uppercase ${
                roleColors[character.role] || roleColors.neutral
              }`}
            >
              {character.role}
            </span>
            {character.status && (
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-sm font-heading uppercase ${
                  statusColors[character.status] || ""
                }`}
              >
                {character.status}
              </span>
            )}
          </div>
        </div>

        <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary/40" />
      </div>
    </button>
  );
}

function ConnectionGroup({ group, characterMap, onSelect }) {
  return (
    <div className="rounded-sm border border-border/50 bg-card overflow-hidden">
      <div className="p-4 border-b border-border/50 bg-secondary/30">
        <h4 className="font-heading text-sm tracking-widest uppercase text-primary">
          {group.group}
        </h4>
      </div>

      <div className="divide-y divide-border/50">
        {group.items.map((item, index) => (
          <ConnectionRow
            key={`${group.group}-${index}`}
            item={item}
            from={characterMap[item.from]}
            to={characterMap[item.to]}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

function ConnectionRow({ item, from, to, onSelect }) {
  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
        <MiniPerson character={from} id={item.from} onSelect={onSelect} />
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-px bg-primary/40" />
          <p className="font-heading text-[9px] tracking-wide uppercase text-primary text-center max-w-[90px]">
            {item.label}
          </p>
          <div className="w-8 h-px bg-primary/40" />
        </div>
        <MiniPerson character={to} id={item.to} onSelect={onSelect} />
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        {item.meaning}
      </p>
    </div>
  );
}

function MiniPerson({ character, id, onSelect }) {
  if (!character) {
    return (
      <div className="rounded-sm border border-border/50 bg-secondary/40 p-2 text-[10px] text-muted-foreground">
        Missing: {id}
      </div>
    );
  }

  return (
    <button
      onClick={() => onSelect(character.id)}
      className="rounded-sm border border-border/50 bg-background/40 hover:border-primary/40 transition-all p-2 text-left"
    >
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-sm overflow-hidden bg-secondary border border-border/50 shrink-0">
          {character.image_url ? (
            <img
              src={character.image_url}
              alt={character.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary/30">
              <Users className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="font-heading text-xs font-bold truncate">
            {character.name}
          </p>
          <p className="text-[10px] text-muted-foreground truncate">
            {character.alias || character.role}
          </p>
        </div>
      </div>
    </button>
  );
}

function FocusPanel({ character, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-primary/30 bg-card overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
        <div className="h-72 md:h-full bg-background overflow-hidden">
          {character.image_url ? (
            <img
              src={character.image_url}
              alt={character.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary/30">
              <Users className="w-12 h-12" />
            </div>
          )}
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Selected Bloodline Node
              </p>
              <h3 className="font-heading text-2xl font-bold mt-1">
                {character.name}
              </h3>
              {character.alias && (
                <p className="font-prose text-base italic text-muted-foreground">
                  "{character.alias}"
                </p>
              )}
              {character.faction && (
                <p className="text-xs text-primary font-heading tracking-widest uppercase mt-2">
                  {character.faction}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-sm bg-secondary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`text-[10px] px-2 py-1 rounded-sm border font-heading tracking-wide uppercase ${
                roleColors[character.role] || roleColors.neutral
              }`}
            >
              {character.role}
            </span>

            {character.status && (
              <span
                className={`text-[10px] px-2 py-1 rounded-sm font-heading uppercase ${
                  statusColors[character.status] || ""
                }`}
              >
                {character.status}
              </span>
            )}
          </div>

          {character.bio && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {character.bio}
            </p>
          )}

          {character.quote && (
            <div className="p-4 border-l-2 border-primary/40 bg-primary/5">
              <p className="font-prose italic text-foreground leading-relaxed">
                "{character.quote}"
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}