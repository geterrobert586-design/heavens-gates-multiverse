import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Download,
  Film,
  Library,
  Music2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import SectionHeader from "../../components/shared/SectionHeader";

const bookFallbacks = {
  1: {
    gate: "The Origin Gate",
    hook:
      "The foundation of Barry Parker, Heavens Gates, the city pressure, the artists, and the first movement of the empire.",
    theme: "origin, pressure, music, ownership",
  },
  2: {
    gate: "The Rising Gate",
    hook:
      "The world expands, the machine notices, and Heavens Gates begins moving beyond survival into structure.",
    theme: "expansion, distribution, industry pressure",
  },
  3: {
    gate: "The Blood Gate",
    hook:
      "Blood memory, hidden truth, family legacy, and the deeper spiritual pressure beneath the empire.",
    theme: "legacy, bloodline, revelation, war",
  },
};

const gatewayStats = [
  { label: "Core Saga", value: "3 Books" },
  { label: "Main Gate", value: "Book One" },
  { label: "Spoiler Rule", value: "Protected" },
  { label: "Universe", value: "Active" },
];

const pathwayCards = [
  {
    title: "Character Vault",
    text:
      "Meet the builders, artists, threats, and legacy carriers moving through the Heavens Gates universe.",
    icon: Users,
    to: "/characters",
  },
  {
    title: "Trailer Room",
    text:
      "Watch no-spoiler cinematic teasers designed to open the world without giving away the books.",
    icon: Film,
    to: "/promos",
  },
  {
    title: "Soundtrack",
    text:
      "Enter the music lane behind the world: artists, producers, sessions, and book-connected records.",
    icon: Music2,
    to: "/soundtrack",
  },
];

export default function Ebooks() {
  const { data: books = [] } = useQuery({
    queryKey: ["ebooks"],
    queryFn: () => base44.entities.Book.list(),
    staleTime: 0,
    cacheTime: 0,
    refetchOnMount: "always",
  });

  const trilogyBooks = useMemo(() => {
    return [...books]
      .filter((book) => book.is_published !== false)
      .sort((a, b) => (a.book_number || 999) - (b.book_number || 999));
  }, [books]);

  const firstBook = trilogyBooks[0];

  return (
    <div className="space-y-8 pb-12">
      <SectionHeader
        eyebrow="Book Library"
        title="The Heavens Gates Trilogy"
        subtitle="The books are the heart of the Multiverse. The promos open the door, but the written story carries the full weight."
      />

      <section className="rounded-sm border border-border/50 bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1">
              <Library className="w-4 h-4 text-primary" />
              <span className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
                Main Story Gateway
              </span>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                The videos are the smoke.
                <span className="block text-primary">
                  The books are the fire.
                </span>
              </h2>

              <p className="text-muted-foreground mt-4 leading-relaxed max-w-2xl">
                Enter the written foundation of the Heavens Gates Multiverse.
                Each book opens another layer of the empire: the music, the
                pressure, the bloodline, the ownership war, and the people
                standing inside it.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {firstBook?.ebook_file_url ? (
                <a
                  href={firstBook.ebook_file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
                >
                  <BookOpen className="w-4 h-4" />
                  Start with Book One
                </a>
              ) : (
                <Link
                  to="#book-grid"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
                >
                  <BookOpen className="w-4 h-4" />
                  Start with Book One
                </Link>
              )}

              <Link
                to="/promos"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-secondary px-4 py-2 text-xs font-heading uppercase tracking-wide text-foreground hover:border-primary/40 transition-colors"
              >
                <Film className="w-4 h-4" />
                Watch Trailer Room
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/15 via-secondary to-background p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-border/50">
            <div className="grid grid-cols-2 gap-3">
              {gatewayStats.map((stat) => (
                <StatBox key={stat.label} label={stat.label} value={stat.value} />
              ))}
            </div>

            <div className="mt-4 rounded-sm border border-primary/30 bg-primary/10 p-4">
              <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
                Reading Rule
              </p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Start with Book One. The Multiverse can be explored through the
                characters, music, and trailers, but the full story begins in
                the written archive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="book-grid" className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            The Trilogy
          </h3>
        </div>

        {trilogyBooks.length === 0 ? (
          <div className="rounded-sm border border-border/50 bg-card p-10 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-primary/30" />
            <p className="font-heading text-xs tracking-widest uppercase text-muted-foreground">
              No books found
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              The local archive did not return any published book records.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {trilogyBooks.map((book, index) => (
              <BookGatewayCard key={book.id || book.title} book={book} index={index} />
            ))}
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pathwayCards.map((card, index) => (
          <PathwayCard key={card.title} card={card} index={index} />
        ))}
      </section>

      <section className="rounded-sm border border-border/50 bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <h3 className="font-heading text-lg tracking-wide uppercase">
            No-Spoiler Promise
          </h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          The public pages introduce the world without exposing the full story.
          The Character Vault, Trailer Room, Soundtrack, and Bloodline Map are
          doorways. The complete movement lives in the books.
        </p>
      </section>
    </div>
  );
}

function BookGatewayCard({ book, index }) {
  const fallback = bookFallbacks[book.book_number] || {
    gate: "Archive Gate",
    hook: book.synopsis || "A Heavens Gates archive entry.",
    theme: "story, legacy, pressure",
  };

  const synopsis = book.synopsis || fallback.hook;
  const price =
    typeof book.ebook_price === "number" ? `$${book.ebook_price.toFixed(2)}` : "Digital";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-sm border border-border/50 bg-card overflow-hidden group hover:border-primary/40 transition-all"
    >
      <div className="h-[420px] bg-background overflow-hidden border-b border-border/50 relative">
        {book.cover_image_url ? (
          <img
  src={book.cover_image_url}
  alt={book.title}
  className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
/>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-background">
            <BookOpen className="w-16 h-16 text-primary/20" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/10 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-primary">
            Book {book.book_number || index + 1}
          </p>
          <h3 className="font-heading text-xl font-bold mt-1 leading-tight">
            {book.title}
          </h3>
          {book.subtitle && (
            <p className="font-prose text-sm italic text-muted-foreground mt-1">
              {book.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <p className="font-heading text-[10px] tracking-widest uppercase text-primary">
            {fallback.gate}
          </p>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-5">
            {synopsis}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(book.themes?.length ? book.themes : fallback.theme.split(", ")).map(
            (theme) => (
              <span
                key={theme}
                className="text-[10px] px-2 py-0.5 rounded-sm bg-secondary border border-border text-muted-foreground"
              >
                {theme}
              </span>
            )
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InfoBlock label="Format" value={book.ebook_format || "PDF"} />
          <InfoBlock label="Price" value={price} />
        </div>

        {book.ebook_file_url ? (
          <a
            href={book.ebook_file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide"
          >
            <Download className="w-4 h-4" />
            Open Digital Book
          </a>
        ) : (
          <button
            disabled
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-secondary text-muted-foreground px-4 py-2 text-xs font-heading uppercase tracking-wide cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            File Coming Soon
          </button>
        )}
      </div>
    </motion.div>
  );
}

function PathwayCard({ card, index }) {
  const Icon = card.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={card.to}
        className="block h-full rounded-sm border border-border/50 bg-card p-5 hover:border-primary/40 hover:bg-primary/5 transition-all"
      >
        <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>

        <h4 className="font-heading text-lg font-bold mt-4">{card.title}</h4>

        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
          {card.text}
        </p>

        <p className="inline-flex items-center gap-1 mt-4 text-[10px] font-heading uppercase tracking-widest text-primary">
          Enter Section
          <ChevronRight className="w-3 h-3" />
        </p>
      </Link>
    </motion.div>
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
      <p className="text-sm text-foreground mt-1">{value}</p>
    </div>
  );
}