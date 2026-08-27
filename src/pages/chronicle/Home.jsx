import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  Clock,
  Eye,
  Music2,
  ArrowRight,
  Shield,
  Star,
  Film,
} from "lucide-react";

const quickLinks = [
  { to: "/books", label: "Book Library", icon: BookOpen, desc: "Enter the trilogy" },
  { to: "/promos", label: "Promo Videos", icon: Film, desc: "Watch the trailer room" },
  { to: "/chronicle", label: "Read the Chronicle", icon: BookOpen, desc: "Follow the main story" },
  { to: "/characters", label: "Character Vault", icon: Users, desc: "Meet the players" },
  { to: "/timeline", label: "Timeline", icon: Clock, desc: "Trace the empire's rise" },
  { to: "/lore", label: "Hidden Lore", icon: Eye, desc: "Uncover the deeper code" },
  { to: "/soundtrack", label: "Soundtrack", icon: Music2, desc: "Feel the frequency" },
  { to: "/empire", label: "The Empire", icon: Shield, desc: "Study the structure" },
];

const doctrines = [
  { text: "Own everything. License nothing you haven't built.", author: "Barry Parker" },
  { text: "The music is the message. The business is the armor.", author: "Barry Parker" },
  { text: "They can steal your sound. They cannot steal your structure.", author: "Makaila Hill Parker" },
  { text: "Every street has a frequency. Learn to tune it.", author: "Asad Mansa" },
];

export default function Home() {
  const [docIndex, setDocIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDocIndex((index) => (index + 1) % doctrines.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden -mx-4 md:-mx-6 lg:-mx-8 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-crimson/10 via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-crimson/8 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/6 rounded-full blur-[80px]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="font-heading text-[10px] tracking-[0.4em] text-primary/80 uppercase mb-4">
            A Living Archive
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-2">
            <span className="text-foreground">HEAVENS GATES</span>
          </h1>

          <h2 className="font-heading text-lg sm:text-xl md:text-2xl font-light tracking-[0.15em] text-primary mb-6">
            MULTIVERSE
          </h2>

          <p className="font-prose text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed italic">
            A gritty, spiritual, street-corporate saga from the heart of
            Columbia, South Carolina. Follow Barry Parker as he builds an empire
            designed for the ages.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/books">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-primary text-primary-foreground font-heading text-xs tracking-widest rounded-sm hover:bg-gold-light transition-colors"
              >
                ENTER BOOK LIBRARY
              </motion.button>
            </Link>

            <Link to="/promos">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 border border-primary/30 text-primary font-heading text-xs tracking-widest rounded-sm hover:bg-primary/5 transition-colors"
              >
                WATCH PROMOS
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Command Portrait */}
      <section className="rounded-sm border border-primary/30 bg-card overflow-hidden gold-glow">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative bg-background overflow-hidden border-b lg:border-b-0 lg:border-r border-border/50">
            <img
              src="/images/home/hg-command-family-photo.jpg"
              alt="Heavens Gates command portrait"
              className="w-full h-full max-h-[620px] object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          <div className="p-6 md:p-8 space-y-4 flex flex-col justify-center">
            <p className="font-heading text-[10px] tracking-[0.35em] text-primary uppercase">
              The Inner Circle
            </p>

            <h3 className="font-heading text-3xl md:text-4xl font-black leading-tight text-foreground">
              Heavens Gates is not just a story.
              <span className="block text-primary">
                It is a house of power.
              </span>
            </h3>

            <p className="font-prose text-base text-muted-foreground leading-relaxed">
              The builders, artists, strategists, bloodline carriers, and
              protectors stand inside one world. Every face carries pressure.
              Every role carries purpose. Every room points back to ownership.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/characters"
                className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
              >
                Enter Character Vault
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/promos"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-secondary px-4 py-2 text-xs font-heading uppercase tracking-wide text-foreground hover:border-primary/40 transition-colors"
              >
                Watch Promo Videos
                <Film className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Promo */}
      <section className="rounded-sm border border-primary/30 bg-card overflow-hidden gold-glow">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="bg-gradient-to-br from-background via-secondary to-primary/20 p-4 md:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-border/50">
            <video
              src="/videos/promos/HG_Heavens_Gates_Remix_Promo_web.mp4"
              className="w-full max-h-[520px] rounded-sm object-contain bg-background"
              muted
              playsInline
              controls
            />
          </div>

          <div className="p-6 md:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <Film className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Featured Promo
              </span>
            </div>

            <div>
              <h3 className="font-heading text-3xl md:text-4xl font-black leading-tight">
                Heaven&apos;s Gates
              </h3>

              <p className="text-xs text-primary font-heading tracking-wide uppercase mt-2">
                Official Song Promo · Remix · Origin Artifact
              </p>
            </div>

            <p className="font-prose text-base text-muted-foreground leading-relaxed">
              A remix built from a poem written years ago during incarceration
              at Kershaw and later brought to life through music.
            </p>

            <p className="font-prose text-lg italic text-foreground border-l-2 border-primary/40 pl-4">
              “Written in confinement. Reborn through music.”
            </p>

            <Link
              to="/promos"
              className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
            >
              Enter Trailer Room
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Multiverse Property Map */}
      <section className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 items-center rounded-sm border border-primary/20 bg-card/50 p-4 md:p-6 overflow-hidden gold-glow">
        <div className="relative rounded-sm overflow-hidden border border-primary/20 bg-background">
          <img
            src="/assets/heavens-gates-launch-poster.png"
            alt="Heavens Gates Multiverse launch poster"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <div>
            <p className="font-heading text-[10px] tracking-[0.35em] text-primary uppercase mb-3">
              The Property Map
            </p>

            <h3 className="font-heading text-2xl md:text-4xl font-black leading-tight text-foreground">
              One Universe. Multiple Doors. One Ownership Structure.
            </h3>

            <p className="font-prose text-lg text-muted-foreground leading-relaxed mt-4">
              Heavens Gates is more than a story page. It is a digital property
              built around books, music, characters, doctrine, ownership
              lessons, and legacy infrastructure. Every section is a room in the
              house. Every room points back to the empire.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Books", text: "The written foundation of the saga.", to: "/books", icon: BookOpen },
              { label: "Promos", text: "The public trailer room and video archive.", to: "/promos", icon: Film },
              { label: "Characters", text: "The players, protectors, builders, and threats.", to: "/characters", icon: Users },
              { label: "Soundtrack", text: "The frequency behind the world.", to: "/soundtrack", icon: Music2 },
              { label: "Empire", text: "The structure behind the movement.", to: "/empire", icon: Shield },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group rounded-sm border border-primary/20 bg-background/70 p-4 hover:bg-primary/5 hover:border-primary/40 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>

                  <div>
                    <p className="font-heading text-[10px] tracking-widest text-primary uppercase mb-1">
                      {item.label}
                    </p>

                    <p className="font-prose text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {["Books", "Music", "Characters", "Doctrine", "Ownership", "Legacy"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-sm border border-primary/20 bg-primary/5 font-heading text-[10px] tracking-widest text-primary uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Rotating Doctrine */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative overflow-hidden rounded-sm border border-primary/20 bg-gradient-to-r from-primary/5 via-crimson/5 to-transparent p-8 text-center red-glow"
      >
        <Star className="w-4 h-4 text-primary/40 mx-auto mb-4" />
        <AnimatedDoctrine doctrine={doctrines[docIndex]} />

        <div className="flex justify-center gap-1.5 mt-4">
          {doctrines.map((_, index) => (
            <button
              key={index}
              onClick={() => setDocIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                index === docIndex ? "bg-primary w-4" : "bg-primary/30"
              }`}
            />
          ))}
        </div>
      </motion.section>

      {/* Quick Links */}
      <section>
        <p className="font-heading text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-5">
          Navigate the Universe
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {quickLinks.map((link, index) => (
            <motion.div
              key={link.to}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <Link
                to={link.to}
                className="group flex items-start gap-3 p-4 rounded-sm bg-card border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <link.icon className="w-4 h-4 text-primary" />
                </div>

                <div className="min-w-0">
                  <p className="font-heading text-[11px] tracking-wide text-foreground leading-tight">
                    {link.label}
                  </p>

                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {link.desc}
                  </p>
                </div>

                <ArrowRight className="w-3 h-3 text-primary/0 group-hover:text-primary/60 ml-auto shrink-0 self-center transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Columbia / Empire Origin */}
      <section className="relative overflow-hidden rounded-sm border border-primary/20 bg-card/50 p-6 md:p-8 gold-glow">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-crimson/10" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 items-center">
          <div className="space-y-3">
            <p className="font-heading text-[10px] tracking-[0.35em] text-primary uppercase">
              The Origin Point
            </p>

            <h3 className="font-heading text-2xl md:text-4xl font-black leading-tight text-foreground">
              Columbia, South Carolina
            </h3>

            <p className="font-prose text-lg text-muted-foreground leading-relaxed">
              The Heavens Gates Multiverse begins where street memory, family
              legacy, music, pressure, and ownership collide. Columbia is not
              just the setting. It is the first gate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "Street Memory", text: "The lived code behind the story." },
              { label: "Legacy Pressure", text: "The force that shapes the empire." },
              { label: "Ownership War", text: "The fight to control the structure." },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-sm border border-primary/20 bg-background/70 p-4"
              >
                <p className="font-heading text-[10px] tracking-widest text-primary uppercase mb-2">
                  {item.label}
                </p>

                <p className="font-prose text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="border-t border-border/50 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {[
            {
              label: "The Founder",
              text:
                "Barry Parker — strategist, protector, shadow operator. The architect of a movement disguised as a music group.",
            },
            {
              label: "The City",
              text:
                "Columbia, South Carolina. A city of coded streets, ancestral memory, and power waiting to be claimed.",
            },
            {
              label: "The Mission",
              text:
                "Protect artists. Control distribution. Preserve ownership. Create generational legacy.",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-sm bg-card border border-border/50"
            >
              <p className="font-heading text-[10px] tracking-widest text-primary uppercase mb-2">
                {item.label}
              </p>

              <p className="font-prose text-base text-muted-foreground leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AnimatedDoctrine({ doctrine }) {
  return (
    <motion.div
      key={doctrine.text}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <blockquote className="font-prose text-xl md:text-2xl italic text-foreground leading-relaxed max-w-2xl mx-auto">
        "{doctrine.text}"
      </blockquote>

      <p className="font-heading text-[10px] tracking-[0.2em] text-primary mt-3 uppercase">
        — {doctrine.author}
      </p>
    </motion.div>
  );
}