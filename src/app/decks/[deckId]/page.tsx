import { notFound } from "next/navigation";
import Flashcards from "@/components/Flashcards";
import { decks, getDeck } from "@/lib/decks";

export function generateStaticParams() {
  return decks.map((d) => ({ deckId: d.id }));
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  const { deckId } = await params;
  const deck = getDeck(deckId);
  if (!deck) notFound();
  return <Flashcards deck={deck} />;
}
