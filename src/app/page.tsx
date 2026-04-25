import Link from "next/link";
import { decks } from "@/lib/decks";

export default function Home() {
  return (
    <div className="app-bg flex flex-col flex-1 min-h-screen">
      <header className="px-6 sm:px-10 pt-8 pb-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-foreground text-background grid place-items-center font-jp font-black text-xl">
          日
        </div>
        <div>
          <div className="text-base font-semibold tracking-tight">
            日本語 Flashcards
          </div>
          <div className="text-xs text-muted">Pick a deck to practice</div>
        </div>
      </header>

      <main className="flex-1 px-6 sm:px-10 pb-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-2">
            Decks
          </h1>
          <p className="text-sm text-muted mb-8">
            Each deck remembers your pass/fail progress separately.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {decks.map((deck) => (
              <Link
                key={deck.id}
                href={`/decks/${deck.id}`}
                className="group block rounded-2xl bg-surface border border-border p-6 hover:border-foreground/30 transition-colors shadow-[var(--shadow)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-lg font-semibold tracking-tight group-hover:text-foreground">
                    {deck.title}
                  </div>
                  <span className="text-xs text-muted shrink-0 mt-1">
                    {deck.cards.length} cards
                  </span>
                </div>
                <div className="text-sm text-muted mt-2 leading-relaxed">
                  {deck.subtitle}
                </div>
                <div className="mt-5 inline-flex items-center text-xs text-muted group-hover:text-foreground transition-colors">
                  Start practicing
                  <span className="ml-1 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="px-6 sm:px-10 py-5 text-center text-xs text-muted">
        <span className="opacity-70">
          Modern Japanese flashcards · pass or fail · your progress stays local
        </span>
      </footer>
    </div>
  );
}
