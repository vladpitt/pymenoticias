import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.email||!body.email.includes("@")) return NextResponse.json({error:"Email requerido"},{status:400});
    const sb = createServerClient();
    const { data, error } = await sb.from("subscribers").upsert({email:body.email.toLowerCase().trim(),name:body.name||null,company:body.company||null,country:body.country||"colombia",source:"website"},{onConflict:"email"}).select("id,email").single();
    if (error) return NextResponse.json({error:error.message},{status:500});
    return NextResponse.json({success:true,message:"¡Bienvenido a PYMELOVERS!",subscriber:{id:data.id,email:data.email}});
  } catch { return NextResponse.json({error:"Error"},{status:500}); }
}
