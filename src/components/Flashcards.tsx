"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Deck, SentenceCard } from "@/lib/decks";
import {
  type CardResult,
  type Direction,
  type ProgressMap,
  type Settings,
  clearProgress,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
} from "@/lib/storage";
import { type FuriganaSegment, parseFurigana } from "@/lib/furigana";

type Props = {
  deck: Deck;
};

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildQueue(
  cards: SentenceCard[],
  progress: ProgressMap,
): SentenceCard[] {
  const failed = cards.filter((c) => progress[c.id] === "fail");
  const unseen = cards.filter((c) => !progress[c.id]);
  const passed = cards.filter((c) => progress[c.id] === "pass");
  return [...shuffle(failed), ...shuffle(unseen), ...shuffle(passed)];
}

const POS_LABEL: Record<string, string> = {
  noun: "noun",
  verb: "verb",
  "i-adjective": "い-adj",
  "na-adjective": "な-adj",
  adverb: "adverb",
  particle: "particle",
  expression: "expression",
};

function JapaneseText({
  segments,
  showFurigana,
  className = "",
}: {
  segments: FuriganaSegment[];
  showFurigana: boolean;
  className?: string;
}) {
  return (
    <span className={`font-jp ${showFurigana ? "has-furigana" : ""} ${className}`}>
      {segments.map((seg, i) => {
        if (seg.type === "kana") {
          return <span key={i}>{seg.text}</span>;
        }
        if (showFurigana && seg.reading) {
          return (
            <ruby key={i}>
              {seg.text}
              <rt>{seg.reading}</rt>
            </ruby>
          );
        }
        return <span key={i}>{seg.text}</span>;
      })}
    </span>
  );
}

function jpFontSize(text: string): string {
  const len = text.length;
  if (len <= 8) return "text-4xl sm:text-5xl";
  if (len <= 14) return "text-3xl sm:text-4xl";
  if (len <= 22) return "text-2xl sm:text-[30px]";
  return "text-xl sm:text-2xl";
}

function enFontSize(text: string): string {
  const len = text.length;
  if (len <= 30) return "text-3xl sm:text-4xl";
  if (len <= 60) return "text-2xl sm:text-3xl";
  if (len <= 90) return "text-xl sm:text-2xl";
  return "text-lg sm:text-xl";
}

export default function Flashcards({ deck }: Props) {
  const [hydrated, setHydrated] = useState(false);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [settings, setSettings] = useState<Settings>({
    furigana: false,
    direction: "jp-to-en",
  });
  const [queue, setQueue] = useState<SentenceCard[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const stored = loadProgress(deck.id);
    const storedSettings = loadSettings();
    setProgress(stored);
    setSettings(storedSettings);
    setQueue(buildQueue(deck.cards, stored));
    setIndex(0);
    setRevealed(false);
    setHydrated(true);
  }, [deck.id, deck.cards]);

  const totals = useMemo(() => {
    let pass = 0;
    let fail = 0;
    for (const id in progress) {
      if (progress[id] === "pass") pass++;
      else if (progress[id] === "fail") fail++;
    }
    return { pass, fail, total: deck.cards.length, seen: pass + fail };
  }, [progress, deck.cards.length]);

  const current = queue[index];
  const segments = useMemo(
    () => (current ? parseFurigana(current.jp, current.reading) : []),
    [current],
  );

  function recordResult(result: CardResult) {
    if (!current) return;
    const next = { ...progress, [current.id]: result };
    setProgress(next);
    saveProgress(deck.id, next);
    advance();
  }

  function advance() {
    setRevealed(false);
    if (index + 1 >= queue.length) {
      setQueue(buildQueue(deck.cards, progress));
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  }

  function skip() {
    advance();
  }

  function reset() {
    clearProgress(deck.id);
    const empty: ProgressMap = {};
    setProgress(empty);
    setQueue(buildQueue(deck.cards, empty));
    setIndex(0);
    setRevealed(false);
  }

  function toggleFurigana() {
    const next = { ...settings, furigana: !settings.furigana };
    setSettings(next);
    saveSettings(next);
  }

  function setDirection(direction: Direction) {
    if (direction === settings.direction) return;
    const next = { ...settings, direction };
    setSettings(next);
    saveSettings(next);
    setRevealed(false);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLElement && e.target.tagName === "INPUT") return;
      if (e.key === " ") {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (revealed && (e.key === "j" || e.key === "J")) {
        recordResult("pass");
      } else if (revealed && (e.key === "f" || e.key === "F")) {
        recordResult("fail");
      } else if (e.key === "ArrowRight") {
        skip();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, current, queue, index, progress]);

  if (!hydrated || !current) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-muted text-sm pulse-soft">Loading…</div>
      </div>
    );
  }

  const progressPct = totals.total
    ? Math.round((totals.seen / totals.total) * 100)
    : 0;

  return (
    <div className="app-bg flex flex-col flex-1 min-h-screen">
      <header className="px-5 sm:px-10 pt-5 pb-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 group"
            aria-label="Back to decks"
          >
            <div className="h-9 w-9 shrink-0 rounded-xl bg-foreground text-background grid place-items-center font-jp font-black text-lg group-hover:opacity-90 transition-opacity">
              日
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted">
                ← Decks
              </div>
              <div className="text-sm font-semibold tracking-tight truncate">
                {deck.title}
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <Stat label="pass" value={totals.pass} tone="success" />
            <Stat label="fail" value={totals.fail} tone="accent" />
            <Stat label="left" value={totals.total - totals.seen} />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <DirectionToggle
            direction={settings.direction}
            onChange={setDirection}
          />
          <button
            onClick={toggleFurigana}
            aria-pressed={settings.furigana}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
              settings.furigana
                ? "bg-foreground text-background border-foreground"
                : "text-muted hover:text-foreground border-border hover:border-foreground/30"
            }`}
            title="Toggle furigana (kana over kanji)"
          >
            <span className="font-jp text-[10px] mr-1.5 align-middle">ふり</span>
            <span className="align-middle">Furigana</span>
          </button>
          <button
            onClick={reset}
            className="text-xs text-muted hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border border-border hover:border-foreground/30 ml-auto"
            title="Clear progress for this deck"
          >
            Reset
          </button>
        </div>
      </header>

      <div className="px-6 sm:px-10">
        <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-foreground transition-[width] duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <main className="flex flex-1 items-center justify-center px-6 sm:px-10 py-10">
        <div className="w-full max-w-xl">
          <div key={`${current.id}-${settings.direction}`} className="card-enter">
            <CardStage
              card={current}
              revealed={revealed}
              segments={segments}
              showFurigana={settings.furigana}
              direction={settings.direction}
              onReveal={() => setRevealed(true)}
            />
          </div>

          <div className="mt-8">
            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="w-full py-4 rounded-2xl bg-foreground text-background font-medium tracking-tight hover:opacity-90 transition-opacity shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              >
                {settings.direction === "jp-to-en"
                  ? "Show translation"
                  : "Show Japanese"}
                <span className="text-xs opacity-60 ml-2">space</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => recordResult("fail")}
                  className="group py-4 rounded-2xl border border-border hover:border-[var(--accent)] bg-surface hover:bg-[var(--accent-soft)] transition-colors font-medium"
                >
                  <span className="text-[var(--accent)]">✕ Fail</span>
                  <span className="text-xs text-muted ml-2 group-hover:text-[var(--accent)]/70">
                    F
                  </span>
                </button>
                <button
                  onClick={() => recordResult("pass")}
                  className="group py-4 rounded-2xl border border-border hover:border-[var(--success)] bg-surface hover:bg-[var(--success-soft)] transition-colors font-medium"
                >
                  <span className="text-[var(--success)]">✓ Pass</span>
                  <span className="text-xs text-muted ml-2 group-hover:text-[var(--success)]/70">
                    J
                  </span>
                </button>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between text-xs text-muted">
              <button
                onClick={skip}
                className="hover:text-foreground transition-colors"
              >
                Skip →
              </button>
              <span>
                Card {index + 1} of {queue.length}
              </span>
            </div>
          </div>
        </div>
      </main>

      <footer className="px-6 sm:px-10 py-5 text-center text-xs text-muted">
        <span className="opacity-70">
          space to flip · J pass · F fail · → skip
        </span>
      </footer>
    </div>
  );
}

function CardStage({
  card,
  revealed,
  segments,
  showFurigana,
  direction,
  onReveal,
}: {
  card: SentenceCard;
  revealed: boolean;
  segments: FuriganaSegment[];
  showFurigana: boolean;
  direction: Direction;
  onReveal: () => void;
}) {
  const jpToEn = direction === "jp-to-en";
  const frontSize = jpToEn ? jpFontSize(card.jp) : enFontSize(card.en);
  const promptLabel = jpToEn ? "What does this mean?" : "How would you say this?";
  const sideLabelFront = jpToEn ? "Japanese" : "English";

  return (
    <div className="card-stage">
      <div
        className={`card-flipper relative w-full aspect-[4/5] sm:aspect-[5/4] ${
          revealed ? "is-flipped" : ""
        }`}
      >
        {/* FRONT */}
        <div className="card-face absolute inset-0 rounded-3xl bg-surface border border-border shadow-[var(--shadow-lg)] p-7 sm:p-9 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted font-medium">
              {sideLabelFront}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
              Tap to reveal
            </span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center text-center">
            {jpToEn ? (
              <JapaneseText
                segments={segments}
                showFurigana={showFurigana}
                className={`font-bold leading-[1.7] tracking-tight text-foreground ${frontSize}`}
              />
            ) : (
              <span
                className={`font-medium leading-snug tracking-tight text-foreground ${frontSize}`}
              >
                “{card.en}”
              </span>
            )}
            <button
              onClick={onReveal}
              className="mt-8 text-xs text-muted hover:text-foreground transition-colors"
            >
              {promptLabel}
            </button>
          </div>

          {card.vocab && (
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted">
              <span>
                Focus:{" "}
                <span className="font-jp text-foreground/70 normal-case tracking-normal">
                  {card.vocab.kanji}
                </span>
              </span>
              <span>{POS_LABEL[card.vocab.partOfSpeech]}</span>
            </div>
          )}
        </div>

        {/* BACK */}
        <div className="card-face back absolute inset-0 rounded-3xl bg-surface border border-border shadow-[var(--shadow-lg)] p-7 sm:p-9 flex flex-col overflow-hidden">
          {jpToEn ? (
            <>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted mb-3">
                Sentence
              </div>
              <JapaneseText
                segments={segments}
                showFurigana={showFurigana}
                className="text-xl sm:text-2xl leading-[1.7] font-medium"
              />
              {!showFurigana && (
                <div className="font-jp text-xs text-muted mt-2 leading-relaxed">
                  {card.reading}
                </div>
              )}

              <div className="my-5 text-lg sm:text-xl tracking-tight italic text-foreground/90">
                “{card.en}”
              </div>
            </>
          ) : (
            <>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted mb-3">
                English
              </div>
              <div className="text-base sm:text-lg italic text-muted">
                “{card.en}”
              </div>

              <div className="my-5 text-[10px] uppercase tracking-[0.18em] text-muted">
                Japanese
              </div>
              <JapaneseText
                segments={segments}
                showFurigana={showFurigana}
                className="text-2xl sm:text-3xl leading-[1.7] font-bold"
              />
              {!showFurigana && (
                <div className="font-jp text-xs text-muted mt-2 leading-relaxed">
                  {card.reading}
                </div>
              )}
            </>
          )}

          {card.vocab && (
            <div className="mt-auto pt-5 border-t border-border">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted mb-3">
                Key word
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="font-jp font-bold text-2xl sm:text-3xl leading-tight">
                    {card.vocab.kanji}
                  </div>
                  <div className="font-jp text-sm text-muted mt-1">
                    {card.vocab.reading}
                    <span className="text-foreground/40 mx-2">·</span>
                    <span className="text-muted">{card.vocab.romaji}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted font-medium px-2 py-1 rounded-md bg-surface-2">
                    {POS_LABEL[card.vocab.partOfSpeech]}
                  </span>
                  <div className="text-sm mt-2 text-foreground/90">
                    {card.vocab.meaning}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DirectionToggle({
  direction,
  onChange,
}: {
  direction: Direction;
  onChange: (d: Direction) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Card direction"
      className="inline-flex items-center rounded-lg border border-border bg-surface p-0.5 text-xs"
    >
      <ToggleSeg
        active={direction === "jp-to-en"}
        onClick={() => onChange("jp-to-en")}
      >
        <span className="font-jp">日</span>
        <span className="opacity-60 mx-1">→</span>
        <span>EN</span>
      </ToggleSeg>
      <ToggleSeg
        active={direction === "en-to-jp"}
        onClick={() => onChange("en-to-jp")}
      >
        <span>EN</span>
        <span className="opacity-60 mx-1">→</span>
        <span className="font-jp">日</span>
      </ToggleSeg>
    </div>
  );
}

function ToggleSeg({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-2.5 py-1 rounded-md transition-colors ${
        active
          ? "bg-foreground text-background"
          : "text-muted hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "success" | "accent";
}) {
  const color =
    tone === "success"
      ? "text-[var(--success)]"
      : tone === "accent"
        ? "text-[var(--accent)]"
        : "text-foreground";
  return (
    <div className="px-3 py-1.5 rounded-lg bg-surface border border-border flex items-baseline gap-1.5">
      <span className={`text-sm font-semibold tabular-nums ${color}`}>
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
    </div>
  );
}
