import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { categorySlug } from "@/lib/english/admin";
import { badRequest } from "@/lib/english/api";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const unavailable = (error: unknown) => {
  console.error("Admin English categories failed", error);
  return NextResponse.json({ error: "The database is unavailable." }, { status: 503 });
};

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const rows = await getPrisma().englishExamCategory.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: { _count: { select: { entries: true } } },
    });
    return NextResponse.json({ categories: rows.map((row) => ({ id: row.id, slug: row.slug, name: row.name, entries: row._count.entries })) });
  } catch (error) {
    return unavailable(error);
  }
}

// POST { name }
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.replace(/\s+/g, " ").trim() : "";
  if (!name || name.length > 60) return badRequest("Category name must be 1-60 characters.");
  const slug = categorySlug(name);
  if (!slug) return badRequest("Category name needs letters or numbers.");
  try {
    const prisma = getPrisma();
    const clash = await prisma.englishExamCategory.findFirst({ where: { OR: [{ slug }, { name }] } });
    if (clash) return NextResponse.json({ error: "That category already exists." }, { status: 409 });
    const count = await prisma.englishExamCategory.count();
    const category = await prisma.englishExamCategory.create({ data: { slug, name, sortOrder: count } });
    return NextResponse.json({ id: category.id, slug, name }, { status: 201 });
  } catch (error) {
    return unavailable(error);
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[\w-]{1,60}$/.test(id)) return badRequest("Invalid id.");
  try {
    await getPrisma().englishExamCategory.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return unavailable(error);
  }
}
