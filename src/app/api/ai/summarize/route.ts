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

  let summary: string;
  try {
    const client = getGeminiClient();
    const response = await client.models.generateContent({
      model: MODEL,
      contents: `Summarize the following study note into 3-5 concise bullet points that capture the key concepts a learner should remember. Respond with only the bullet points, no preamble.\n\nTitle: ${note.title}\n\n${note.content}`
    });
    summary = response.text ?? "";
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "AI request failed" },
      { status: 500 }
    );
  }

  await prisma.note.update({ where: { id: noteId }, data: { summary } });

  return NextResponse.json({ summary });
}
