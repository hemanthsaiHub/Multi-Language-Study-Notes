import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const due = searchParams.get("due");
  const noteId = searchParams.get("noteId");

  const cards = await prisma.flashcard.findMany({
    where: {
      ...(noteId && { noteId }),
      ...(due === "true" && { dueDate: { lte: new Date() } })
    },
    include: { note: { select: { title: true } } },
    orderBy: { dueDate: "asc" }
  });

  return NextResponse.json(cards);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.noteId || !body.front || !body.back) {
    return NextResponse.json(
      { error: "noteId, front and back are required" },
      { status: 400 }
    );
  }

  // Support creating a single card or a batch (from AI generation).
  const cardsInput = Array.isArray(body.cards)
    ? body.cards
    : [{ front: body.front, back: body.back }];

  const created = await prisma.$transaction(
    cardsInput.map((c: { front: string; back: string }) =>
      prisma.flashcard.create({
        data: { noteId: body.noteId, front: c.front, back: c.back }
      })
    )
  );

  return NextResponse.json(created, { status: 201 });
}
