import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const folders = await prisma.folder.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { notes: true } } }
  });
  return NextResponse.json(folders);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.name || typeof body.name !== "string") {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }
  const folder = await prisma.folder.create({
    data: { name: body.name.trim(), color: body.color ?? "#E8A33D" }
  });
  return NextResponse.json(folder, { status: 201 });
}
