import { notFound } from "next/navigation";
import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import type { Article } from "@/lib/supabase";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const sb = createServerClient();
    const { data } = await sb.from("articles").select("title,excerpt,title_seo,metadescription,og_title,og_description").eq("slug",slug).single();
    if (!data) return { title: "No encontrado" };
    return { title: `${data.title_seo||data.title} | PYME Noticias`, description: data.metadescription||data.excerpt, openGraph: { title: data.og_title||data.title, description: data.og_description||data.excerpt||undefined, type: "article" as const, siteName: "PYME Noticias" } };
  } catch { return { title: "PYME Noticias" }; }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  let article: Article | null = null;
  let related: Article[] = [];
  try {
    const sb = createServerClient();
    const { data } = await sb.from("articles").select("*").eq("slug",slug).eq("status","published").single();
    article = data;
    if (article) { const { data: rel } = await sb.from("articles").select("*").eq("status","published").eq("category",article.category).neq("id",article.id).order("published_at",{ascending:false}).limit(3); related = rel??[]; }
  } catch {}
  if (!article) notFound();
  return (<>
    <section className="relative w-full bg-ink-black py-16 md:py-24"><div className="max-w-content mx-auto px-grid-margin">
      <span className="bg-editorial-red inline-block px-3 py-1 mb-4"><span className="text-white label-caps">{article.antetitulo||article.category}</span></span>
      <h1 className="text-white font-serif text-display-xl-mobile md:text-display-xl max-w-4xl mb-6">{article.title}</h1>
      {article.bajada&&<p className="text-surface-variant text-body-lg max-w-2xl mb-6">{article.bajada}</p>}
      <div className="flex items-center gap-4 text-surface-variant label-caps">{article.published_at&&<time>{new Date(article.published_at).toLocaleDateString("es-CO",{day:"numeric",month:"short",year:"numeric"})}</time>}{article.author&&<><span className="w-1 h-1 bg-surface-variant rounded-full"/><span>{article.author}</span></>}</div>
    </div></section>
    <main className="max-w-content mx-auto px-grid-margin py-section-gap flex flex-col lg:flex-row gap-12">
      <article className="flex-1 max-w-[720px] space-y-8">
        <div className="prose-pyme [&_h2]:text-headline-md [&_h2]:font-serif [&_h2]:font-semibold [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-body-lg [&_p]:leading-relaxed [&_p]:mb-4 [&_strong]:font-bold" dangerouslySetInnerHTML={{__html:article.content}}/>
        {article.cta&&<div className="bg-paper-cream border-l-4 border-editorial-red p-6 my-8"><p className="font-serif text-quote italic">{article.cta}</p></div>}
        {article.faqs&&article.faqs.length>0&&<section className="mt-12"><h2 className="text-headline-md font-serif font-semibold mb-8">Preguntas Frecuentes</h2><div className="space-y-6">{article.faqs.map((f,i)=>(<div key={i} className="border-b border-outline-variant pb-6"><h3 className="font-bold mb-2">{f.question}</h3><p className="text-body-md text-on-surface-variant">{f.answer}</p></div>))}</div></section>}
        {article.sources&&article.sources.length>0&&<p className="text-body-md text-meta-slate mt-8">Fuentes: {article.sources.join(", ")}</p>}
        {article.tags&&<div className="flex flex-wrap gap-2 mt-6">{article.tags.map(t=>(<span key={t} className="bg-surface-container px-3 py-1 label-caps text-meta-slate">{t}</span>))}</div>}
      </article>
      <aside className="w-full lg:w-80 lg:shrink-0 space-y-8">
        {related.length>0&&<div><h3 className="label-caps text-meta-slate mb-6">Noticias Relacionadas</h3><div className="space-y-6">{related.map(r=>(<Link key={r.id} href={`/articulo/${r.slug}`} className="group block"><span className="label-caps text-meta-slate block mb-1">{r.category}</span><h4 className="font-bold leading-tight group-hover:text-editorial-red transition-colors">{r.title}</h4></Link>))}</div></div>}
        <div className="bg-editorial-red text-white p-8"><h3 className="text-headline-md font-serif font-semibold mb-4">Únete a los PYMELOVERS</h3><p className="text-body-md opacity-90 mb-6">Recibe el análisis semanal que activa la economía de LATAM.</p><input type="email" placeholder="Tu correo" className="w-full bg-white text-on-surface px-4 py-3 mb-4"/><button className="w-full bg-ink-black text-white label-caps py-3">SUSCRIBIRME</button></div>
      </aside>
    </main>
    {article.faqs&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:article.faqs.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))})}}/> }
  </>);
}
