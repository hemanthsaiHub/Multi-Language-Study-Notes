import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient, MODEL } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { noteId } = body;
  if (!noteId) {
    return NextResponse.json({ error: "noteId is required" }, { status: 400 });
  }

  const note = await prisma.note.findUnique({ where: { id: noteId } });
  if (!note) return NextResponse.json({ error: "not found" }, { status: 404 });

  let cards: { front: string; back: string }[];
  try {
    const client = getGeminiClient();
    const response = await client.models.generateContent({
      model: MODEL,
      config: {
        systemInstruction:
          'Generate spaced-repetition flashcards from study notes. Respond with ONLY valid JSON: an array of objects like [{"front": "...", "back": "..."}]. No markdown fences, no preamble. Make 4-8 cards, each testing one atomic fact or concept.',
        responseMimeType: "application/json"
      },
      contents: `Title: ${note.title}\n\n${note.content}`
    });
    const raw = response.text ?? "[]";
    const cleaned = raw.replace(/```json|```/g, "").trim();
    cards = JSON.parse(cleaned);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "AI request or parsing failed" },
      { status: 500 }
    );
  }

  const created = await prisma.$transaction(
    cards.map((c) =>
      prisma.flashcard.create({ data: { noteId, front: c.front, back: c.back } })
    )
  );

  return NextResponse.json(created, { status: 201 });
}
