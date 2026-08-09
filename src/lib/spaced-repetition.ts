// SM-2 spaced repetition algorithm (the same core scheme used by Anki).
// Grade is 0-5, where the recommended mapping for a simple UI is:
//   0-2 -> "Again" (forgot / hard to recall)
//   3   -> "Good"  (recalled with effort)
//   4-5 -> "Easy"  (recalled instantly)

export interface CardState {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
}

export interface ReviewResult extends CardState {
  dueDate: Date;
}

export function schedule(card: CardState, grade: number): ReviewResult {
  let { easeFactor, intervalDays, repetitions } = card;

  if (grade < 3) {
    // Forgotten: reset repetitions, review again soon.
    repetitions = 0;
    intervalDays = 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
  }

  // Update ease factor regardless of pass/fail (standard SM-2 formula).
  easeFactor =
    easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + intervalDays);

  return { easeFactor, intervalDays, repetitions, dueDate };
}

export const GRADE_LABELS: { grade: number; label: string; hint: string }[] = [
  { grade: 0, label: "Again", hint: "No idea" },
  { grade: 3, label: "Good", hint: "Got it, with effort" },
  { grade: 5, label: "Easy", hint: "Instant recall" }
];
