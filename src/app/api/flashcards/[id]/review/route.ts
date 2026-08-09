import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { schedule } from "@/lib/spaced-repetition";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const grade = Number(body.grade);
  if (Number.isNaN(grade) || grade < 0 || grade > 5) {
    return NextResponse.json(
      { error: "grade must be a number 0-5" },
      { status: 400 }
    );
  }

  const card = await prisma.flashcard.findUnique({ where: { id } });
  if (!card) return NextResponse.json({ error: "not found" }, { status: 404 });

  const result = schedule(
    {
      easeFactor: card.easeFactor,
      intervalDays: card.intervalDays,
      repetitions: card.repetitions
    },
    grade
  );

  const updated = await prisma.flashcard.update({
    where: { id },
    data: {
      easeFactor: result.easeFactor,
      intervalDays: result.intervalDays,
      repetitions: result.repetitions,
      dueDate: result.dueDate,
      lastReviewed: new Date()
    }
  });

  return NextResponse.json(updated);
}
