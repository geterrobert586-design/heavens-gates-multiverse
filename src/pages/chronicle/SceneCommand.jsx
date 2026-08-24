import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Clapperboard,
  Copy,
  Film,
  Image,
  MapPin,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import SectionHeader from "../../components/shared/SectionHeader";
import {
  assetRegistry,
  sceneTemplates,
  buildScenePrompt,
  getAllowedPartners,
} from "../../data/assetRegistry";

const characterAssets = assetRegistry.filter(
  (asset) => asset.assetType === "character_image"
);

const emotionOptions = [
  "laughter after tension",
  "quiet suspicion",
  "serious business pressure",
  "fatherly mentorship",
  "studio focus",
  "ancestral warning",
  "romantic warmth",
  "controlled anger",
  "victory without celebration",
  "street pressure turning into discipline",
];

const locationOptions = [
  "dark Heavens Gates recording studio",
  "Columbia city-night street",
  "music empire command office",
  "dim studio lounge",
  "cold interrogation room",
  "high-rise boardroom",
  "ancestral dream threshold",
  "family kitchen table",
  "distribution warehouse",
];

const actionOptions = [
  "sharing a serious moment",
  "laughing together after surviving a tense meeting",
  "standing in silence while the city lights move behind them",
  "reviewing paperwork that could change the future",
  "listening to a beat before a major decision",
  "facing each other across a table with unresolved tension",
  "walking through the studio while the empire comes alive",
  "receiving a warning without fully understanding it yet",
];

const formatOptions = [
  "vertical 9:16 social video",
  "wide cinematic trailer shot",
  "square social media teaser",
  "motion comic panel sequence",
  "AI image-to-video prompt",
];

export default function SceneCommand() {
  const [primaryAssetId, setPrimaryAssetId] = useState("HG-CHAR-BARRY-001");
  const [partnerAssetId, setPartnerAssetId] = useState("HG-CHAR-MAKAILA-001");
  const [sceneType, setSceneType] = useState("two_character_scene");
  const [sceneTitle, setSceneTitle] = useState("The Builder Laughs Last");
  const [emotion, setEmotion] = useState("laughter after tension");
  const [location, setLocation] = useState("dark Heavens Gates recording studio");
  const [action, setAction] = useState(
    "laughing together after surviving a tense meeting"
  );
  const [purpose, setPurpose] = useState(
    "short no-spoiler teaser that sells the world without revealing the books"
  );
  const [outputFormat, setOutputFormat] = useState("vertical 9:16 social video");
  const [duration, setDuration] = useState("30-60 seconds");
  const [copied, setCopied] = useState(false);

  const primaryAsset = useMemo(
    () => characterAssets.find((asset) => asset.assetId === primaryAssetId),
    [primaryAssetId]
  );

  const partnerAsset = useMemo(
    () => characterAssets.find((asset) => asset.assetId === partnerAssetId),
    [partnerAssetId]
  );

  const allowedPartners = useMemo(() => {
    return getAllowedPartners(primaryAssetId);
  }, [primaryAssetId]);

  const selectedAssets = useMemo(() => {
    return [primaryAsset, partnerAsset].filter(Boolean);
  }, [primaryAsset, partnerAsset]);

  const prompt = useMemo(() => {
    return buildScenePrompt({
      sceneTitle,
      sceneType,
      assetIds: selectedAssets.map((asset) => asset.assetId),
      emotion,
      location,
      action,
      purpose,
      outputFormat,
      duration,
    });
  }, [
    sceneTitle,
    sceneType,
    selectedAssets,
    emotion,
    location,
    action,
    purpose,
    outputFormat,
    duration,
  ]);

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Scene Command Engine"
        title="Asset-to-Scene Generator"
        subtitle="Turn registered Heavens Gates character images into no-spoiler cinematic prompts for trailers, motion comics, AI video clips, and social episodes."
      />

      <section className="rounded-sm border border-border/50 bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr]">
          <div className="p-6 md:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <Clapperboard className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Registered Image Identity System
              </span>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                The image has a code.
                <span className="block text-primary">
                  The code has a character.
                </span>
              </h2>

              <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
                Pick two registered Heavens Gates assets, choose the emotion,
                setting, and scene action, then generate a protected cinematic
                prompt. The goal is to build traffic around the books without
                exposing the books.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/15 via-secondary to-background p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-border/50">
            <div className="grid grid-cols-2 gap-3">
              <StatBox label="Assets" value={characterAssets.length} />
              <StatBox label="Templates" value={sceneTemplates.length} />
              <StatBox label="Spoiler Rule" value="Protected" />
              <StatBox label="Output" value="Prompt" />
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/10 p-4">
              <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
                Core Rule
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Sell the world, not the pages. Every scene should create hunger
                for the books without giving away the book.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6">
        <div className="space-y-4">
          <PanelTitle icon={Users} title="Scene Inputs" />

          <div className="rounded-sm border border-border/50 bg-card p-5 space-y-4">
            <Field label="Scene Title">
              <input
                value={sceneTitle}
                onChange={(e) => setSceneTitle(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              />
            </Field>

            <Field label="Scene Type">
              <select
                value={sceneType}
                onChange={(e) => setSceneType(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {sceneTemplates.map((template) => (
                  <option key={template.sceneType} value={template.sceneType}>
                    {template.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Primary Asset">
              <select
                value={primaryAssetId}
                onChange={(e) => {
                  const nextPrimary = e.target.value;
                  const partners = getAllowedPartners(nextPrimary);
                  setPrimaryAssetId(nextPrimary);

                  if (partners.length > 0) {
                    setPartnerAssetId(partners[0].assetId);
                  }
                }}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {characterAssets.map((asset) => (
                  <option key={asset.assetId} value={asset.assetId}>
                    {asset.assetId} — {asset.characterName}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Scene Partner">
              <select
                value={partnerAssetId}
                onChange={(e) => setPartnerAssetId(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {allowedPartners.map((asset) => (
                  <option key={asset.assetId} value={asset.assetId}>
                    {asset.assetId} — {asset.characterName}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Emotion">
              <select
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {emotionOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Location">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {locationOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Action">
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {actionOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Output Format">
              <select
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {formatOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Duration">
              <input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              />
            </Field>

            <Field label="Purpose">
              <textarea
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full min-h-24 rounded-sm bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-primary/50"
              />
            </Field>
          </div>
        </div>

        <div className="space-y-4">
          <PanelTitle icon={Film} title="Generated Scene Package" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedAssets.map((asset) => (
              <AssetPreview key={asset.assetId} asset={asset} />
            ))}
          </div>

          <div className="rounded-sm border border-primary/30 bg-card overflow-hidden">
            <div className="flex items-center justify-between gap-3 p-4 border-b border-border/50 bg-secondary/30">
              <div>
                <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                  Prompt Output
                </p>
                <h3 className="font-heading text-lg font-bold">
                  Copy into AI video or image tool
                </h3>
              </div>

              <button
                onClick={copyPrompt}
                className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-3 py-2 text-xs font-heading uppercase tracking-wide"
              >
                <Copy className="w-4 h-4" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="max-h-[620px] overflow-auto whitespace-pre-wrap p-5 text-xs leading-relaxed text-muted-foreground">
              {prompt}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="rounded-sm border border-border/50 bg-background/50 p-4">
      <p className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </p>
      <p className="font-heading text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}

function PanelTitle({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      <h3 className="font-heading text-lg tracking-wide uppercase">{title}</h3>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="font-heading text-[10px] tracking-widest uppercase text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function AssetPreview({ asset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-sm border border-border/50 bg-card overflow-hidden"
    >
      <div className="h-64 bg-background overflow-hidden border-b border-border/50">
        {asset.filePath ? (
          <img
            src={asset.filePath}
            alt={asset.characterName}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-primary/30">
            <Image className="w-10 h-10" />
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div>
          <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
            {asset.assetId}
          </p>
          <h4 className="font-heading text-lg font-bold mt-1">
            {asset.characterName}
          </h4>
          <p className="text-xs text-muted-foreground mt-1">{asset.role}</p>
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
          <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p>{asset.visualIdentity}</p>
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
          <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p>{asset.defaultSettings?.slice(0, 3).join(", ")}</p>
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
          <Wand2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p>{asset.style}</p>
        </div>
      </div>
    </motion.div>
  );
}