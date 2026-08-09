import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient, MODEL } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const question: string = body.question;
  if (!question || typeof question !== "string") {
    return NextResponse.json({ error: "question is required" }, { status: 400 });
  }

  // Pull in a working set of notes as context. If the caller scopes to a
  // single note, use just that one; otherwise search across all notes for
  // ones that look relevant by simple keyword match, capped to keep the
  // prompt small.
  let notes;
  if (body.noteId) {
    notes = await prisma.note.findMany({ where: { id: body.noteId } });
  } else {
    const keywords = question
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3)
      .slice(0, 6);

    notes = await prisma.note.findMany({
      where: keywords.length
        ? { OR: keywords.map((k) => ({ content: { contains: k } })) }
        : {},
      take: 8,
      orderBy: { updatedAt: "desc" }
    });
  }

  const context = notes
    .map((n: (typeof notes)[number]) => `### ${n.title}\n${n.content}`)
    .join("\n\n")
    .slice(0, 12000); // keep prompt bounded

  try {
    const client = getGeminiClient();
    const response = await client.models.generateContent({
      model: MODEL,
      config: {
        systemInstruction:
          "You are a study assistant answering questions using only the user's own notes, provided as context below. If the notes don't contain the answer, say so plainly rather than guessing."
      },
      contents: `Notes:\n${context || "(no matching notes found)"}\n\nQuestion: ${question}`
    });
    const answer = response.text ?? "";
    return NextResponse.json({
      answer,
      sources: notes.map((n: (typeof notes)[number]) => ({ id: n.id, title: n.title }))
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "AI request failed" },
      { status: 500 }
    );
  }
}
