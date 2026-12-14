import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { currentAdmin } from "@/lib/admin";
import sql from "@/lib/db";

const patchSchema = z.object({ published: z.boolean() });

// Hide (unpublish) or delete anyone's remix.
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentAdmin())) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  // The database keeps a remix of commercial or unverified music private, even for an admin (migration 001).
  const rows = await sql<{ id: string; published: boolean; source_type: string }[]>`
    UPDATE remixes SET published = ${parsed.data.published}, updated_at = now()
    WHERE id = ${(await params).id} RETURNING id, published, source_type
  `;
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (parsed.data.published && !rows[0].published) {
    return NextResponse.json({ error: `It stays private: its music is ${rows[0].source_type}. Only original or Creative Commons remixes can be public.` }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentAdmin())) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const rows = await sql`DELETE FROM remixes WHERE id = ${(await params).id} RETURNING id`;
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
