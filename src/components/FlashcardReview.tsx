"use client";

import { useState } from "react";
import { FlashcardT } from "@/types";
import { RotateCcw, Brain, PartyPopper } from "lucide-react";

interface Props {
  cards: FlashcardT[];
  onReview: (id: string, grade: number) => Promise<void>;
}

const GRADES = [
  { grade: 0, label: "Again", hint: "No idea", color: "bg-red-500/15 text-red-400 hover:bg-red-500/25" },
  { grade: 3, label: "Good", hint: "Got it, with effort", color: "bg-amber-500/15 text-amber-400 hover:bg-amber-500/25" },
  { grade: 5, label: "Easy", hint: "Instant recall", color: "bg-leaf-500/15 text-leaf-400 hover:bg-leaf-500/25" }
];

export default function FlashcardReview({ cards, onReview }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewing, setReviewing] = useState(false);

  const card = cards[index];

  async function grade(g: number) {
    if (!card || reviewing) return;
    setReviewing(true);
    await onReview(card.id, g);
    setReviewing(false);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  if (!card) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <PartyPopper size={32} className="text-amber-400 mb-3" />
        <h2 className="font-display text-xl font-bold text-ink-50">
          {cards.length === 0 && index === 0
            ? "Nothing due right now"
            : "You're through the deck"}
        </h2>
        <p className="text-ink-300 text-sm mt-2 max-w-sm font-body">
          {cards.length === 0 && index === 0
            ? "Generate flashcards from a note, or check back once cards come due."
            : "Cards you rated lower will come back sooner. Good work."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 bg-rule-lines">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between mb-4 text-xs font-mono text-ink-300">
          <span className="flex items-center gap-1.5">
            <Brain size={13} /> {card.note?.title}
          </span>
          <span>
            {index + 1} / {cards.length}
          </span>
        </div>

        <button
          onClick={() => setFlipped((f) => !f)}
          className="w-full min-h-[280px] rounded-xl border border-ink-700 bg-ink-800 shadow-card p-8 flex items-center justify-center text-center transition-transform active:scale-[0.99]"
        >
          <div>
            <span className="text-[10px] uppercase tracking-widest text-ink-300 font-mono block mb-4">
              {flipped ? "Answer" : "Question"}
            </span>
            <p className="font-display text-lg text-ink-50 leading-relaxed">
              {flipped ? card.back : card.front}
            </p>
            {!flipped && (
              <span className="text-xs text-ink-300 font-mono mt-6 flex items-center justify-center gap-1.5">
                <RotateCcw size={12} /> tap to flip
              </span>
            )}
          </div>
        </button>

        {flipped && (
          <div className="grid grid-cols-3 gap-3 mt-5">
            {GRADES.map((g) => (
              <button
                key={g.grade}
                onClick={() => grade(g.grade)}
                disabled={reviewing}
                className={`rounded-lg py-3 text-sm font-semibold transition-colors disabled:opacity-50 ${g.color}`}
              >
                {g.label}
                <span className="block text-[10px] font-mono font-normal opacity-70 mt-0.5">
                  {g.hint}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
