import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  const folderId = searchParams.get("folderId");
  const tag = searchParams.get("tag");

  const notes = await prisma.note.findMany({
    where: {
      ...(folderId && { folderId }),
      ...(tag && { tags: { some: { tag: { name: tag } } } }),
      ...(q && {
        OR: [
          { title: { contains: q } },
          { content: { contains: q } }
        ]
      })
    },
    include: {
      folder: true,
      tags: { include: { tag: true } },
      _count: { select: { flashcards: true } }
    },
    orderBy: { updatedAt: "desc" }
  });

  const shaped = notes.map((n: (typeof notes)[number]) => ({
    ...n,
    tags: n.tags.map((nt: (typeof n.tags)[number]) => nt.tag)
  }));

  return NextResponse.json(shaped);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.title || typeof body.title !== "string") {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const tagNames: string[] = Array.isArray(body.tags) ? body.tags : [];

  const note = await prisma.note.create({
    data: {
      title: body.title.trim(),
      content: body.content ?? "",
      folderId: body.folderId ?? null,
      tags: {
        create: await Promise.all(
          tagNames.map(async (name: string) => {
            const tag = await prisma.tag.upsert({
              where: { name: name.trim().toLowerCase() },
              update: {},
              create: { name: name.trim().toLowerCase() }
            });
            return { tag: { connect: { id: tag.id } } };
          })
        )
      }
    },
    include: { folder: true, tags: { include: { tag: true } } }
  });

  return NextResponse.json(
    { ...note, tags: note.tags.map((t: (typeof note.tags)[number]) => t.tag) },
    { status: 201 }
  );
}
