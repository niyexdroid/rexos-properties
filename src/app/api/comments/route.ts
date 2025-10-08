export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { addComment, readComments } from "@/lib/commentsStore";

export async function GET() {
  return NextResponse.json(readComments());
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.message) {
    return NextResponse.json(
      { error: "Name and message required" },
      { status: 400 }
    );
  }
  const email =
    typeof body.email === "string" && /.+@.+/.test(body.email)
      ? body.email
      : undefined;
  const rec = addComment({ name: body.name, email, message: body.message });
  return NextResponse.json(rec, { status: 201 });
}
