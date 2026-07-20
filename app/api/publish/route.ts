import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";
const REQUIRED = ["title","antetitulo","bajada","content","excerpt","category","tags","author","sources","title_seo","keyword_principal","metadescription","faqs","cta"];
const CATS = ["economia","finanzas","tecnologia","liderazgo","mercados","entrevistas","opinion","emprendimiento","convocatorias"];
export async function POST(req: NextRequest) {
  const key = req.headers.get("Authorization")?.replace("Bearer ","");
  if (!key || key !== process.env.NEWSROOM_API_KEY) return NextResponse.json({error:"No autorizado"},{status:401});
  try {
    const body = await req.json();
    const missing = REQUIRED.filter(f=>!body[f]||(Array.isArray(body[f])&&body[f].length===0));
    if (missing.length>0) return NextResponse.json({error:"Campos faltantes",missing},{status:400});
    const slug = body.slug || body.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").substring(0,100);
    const record = { title:body.title, antetitulo:body.antetitulo||null, bajada:body.bajada||null, slug, content:body.content, excerpt:body.excerpt||null, category:body.category.toLowerCase(), subcategories:body.subcategories||null, tags:body.tags||null, country:body.country||"colombia", author:body.author||null, sources:body.sources||null, status:body.status||"published", featured:body.featured??false, breaking:body.breaking??false, published_at:body.published_at||new Date().toISOString(), title_seo:body.title_seo||null, keyword_principal:body.keyword_principal||null, keywords_secundarias:body.keywords_secundarias||null, metadescription:body.metadescription||null, og_title:body.og_title||body.title_seo||null, og_description:body.og_description||body.metadescription||null, social_title:body.social_title||body.title||null, image_url:body.image_url||null, alt_image:body.alt_image||null, image_filename:body.image_filename||null, pie_foto:body.pie_foto||null, image_description:body.image_description||null, cta:body.cta||null, faqs:body.faqs||null };
    const sb = createServerClient();
    const { data, error } = await sb.from("articles").upsert(record,{onConflict:"slug"}).select("id,slug,status,title").single();
    if (error) return NextResponse.json({error:"Error Supabase",details:error.message},{status:500});
    return NextResponse.json({success:true,message:`Artículo "${data.title}" publicado.`,article:{id:data.id,slug:data.slug,status:data.status,url:`/articulo/${data.slug}`}});
  } catch { return NextResponse.json({error:"Error interno"},{status:500}); }
}
export async function GET() { return NextResponse.json({status:"ok",service:"PYME Noticias API v2",required_fields:REQUIRED,categories:CATS}); }
