export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { deleteComment, readComments } from "@/lib/commentsStore";
import { auth } from "@/auth";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params;
  const session = await auth();
  const role = (session as unknown as { role?: string } | null)?.role;
  if (!session || role !== "admin")
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  deleteComment(params.id);
  return NextResponse.json({ ok: true });
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params;
  const all = readComments();
  const item = all.find((c) => c.id === params.id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}
