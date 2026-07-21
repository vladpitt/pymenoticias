import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.article_id || !body.author_name || !body.content) {
      return NextResponse.json({ error: "Campos requeridos: article_id, author_name, content" }, { status: 400 });
    }
    if (body.content.length > 2000) {
      return NextResponse.json({ error: "Comentario demasiado largo" }, { status: 400 });
    }
    const sb = createServerClient();
    const { data, error } = await sb
      .from("comments")
      .insert({
        article_id: body.article_id,
        author_name: body.author_name.slice(0, 100),
        content: body.content,
        parent_id: body.parent_id || null,
        approved: false,
      })
      .select("id")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({
      success: true,
      message: "Comentario enviado. Se publicará luego de ser revisado.",
      id: data.id,
    });
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
