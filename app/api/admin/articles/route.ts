import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return null;
  }
  return session;
}

export async function GET() {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const articles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ articles });
}

export async function POST(request: NextRequest) {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const { title, body: content, coverImage, draft } = body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ error: "El título es obligatorio" }, { status: 400 });
  }

  const baseSlug = slugify(title);
  if (!baseSlug) {
    return NextResponse.json({ error: "No se pudo generar un slug válido" }, { status: 400 });
  }

  let slug = baseSlug;
  let attempt = 1;
  while (await prisma.article.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${++attempt}`;
  }

  const isDraft = draft ?? true;
  const article = await prisma.article.create({
    data: {
      title: title.trim(),
      slug,
      body: content ?? "",
      coverImage: coverImage ?? null,
      draft: isDraft,
      publishedAt: isDraft ? null : new Date(),
    },
  });

  return NextResponse.json({ article }, { status: 201 });
}
