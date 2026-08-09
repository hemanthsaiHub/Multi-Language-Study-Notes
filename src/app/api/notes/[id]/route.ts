import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const note = await prisma.note.findUnique({
    where: { id },
    include: { folder: true, tags: { include: { tag: true } }, flashcards: true }
  });
  if (!note) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({
    ...note,
    tags: note.tags.map((t: (typeof note.tags)[number]) => t.tag)
  });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  if (body.tags !== undefined) {
    const tagNames: string[] = body.tags;
    await prisma.noteTag.deleteMany({ where: { noteId: id } });
    for (const name of tagNames) {
      const tag = await prisma.tag.upsert({
        where: { name: name.trim().toLowerCase() },
        update: {},
        create: { name: name.trim().toLowerCase() }
      });
      await prisma.noteTag.create({
        data: { noteId: id, tagId: tag.id }
      });
    }
  }

  const note = await prisma.note.update({
    where: { id },
    data: {
      ...(body.title !== undefined && { title: body.title }),
      ...(body.content !== undefined && { content: body.content }),
      ...(body.folderId !== undefined && { folderId: body.folderId }),
      ...(body.summary !== undefined && { summary: body.summary })
    },
    include: { folder: true, tags: { include: { tag: true } } }
  });

  return NextResponse.json({
    ...note,
    tags: note.tags.map((t: (typeof note.tags)[number]) => t.tag)
  });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.note.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
