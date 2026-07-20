import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import type { Article } from "@/lib/supabase";

export const revalidate = 60;

async function getData() {
  try {
    const sb = createServerClient();
    const [heroR, featR, breakR, convR] = await Promise.all([
      sb.from("articles").select("*").eq("status","published").eq("featured",true).order("published_at",{ascending:false}).limit(1).single(),
      sb.from("articles").select("*").eq("status","published").eq("featured",false).order("published_at",{ascending:false}).limit(4),
      sb.from("articles").select("*").eq("status","published").eq("breaking",true).order("published_at",{ascending:false}).limit(4),
      sb.from("convocatorias").select("*").eq("status","active").order("deadline",{ascending:true}).limit(3)
    ]);
    return { hero: heroR.data, featured: featR.data??[], breaking: breakR.data??[], convocatorias: convR.data??[] };
  } catch { return { hero: null, featured: [], breaking: [], convocatorias: [] }; }
}

export default async function Home() {
  const { hero, featured, breaking, convocatorias } = await getData();
  return (<>
    {hero && <section className="relative w-full bg-ink-black py-16 md:py-24">
      <div className="max-w-content mx-auto px-grid-margin">
        <span className="bg-editorial-red inline-block px-3 py-1 mb-4"><span className="text-white label-caps">{hero.antetitulo || hero.category}</span></span>
        <Link href={`/articulo/${hero.slug}`}><h1 className="text-white font-serif text-display-xl-mobile md:text-display-xl max-w-4xl mb-6 leading-tight hover:underline decoration-2">{hero.title}</h1></Link>
        {hero.bajada && <p className="text-surface-variant text-body-lg max-w-2xl mb-6">{hero.bajada}</p>}
        <div className="flex items-center gap-4 text-surface-variant label-caps">{hero.author && <span>{hero.author}</span>}{hero.published_at && <><span className="w-1 h-1 bg-surface-variant rounded-full"/><time>{new Date(hero.published_at).toLocaleDateString("es-CO",{day:"numeric",month:"short",year:"numeric"})}</time></>}</div>
      </div>
    </section>}
    <main className="max-w-content mx-auto px-grid-margin py-section-gap">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-section-gap">
          {featured.length>0 && <section><h2 className="label-caps text-editorial-red mb-8 pb-2 border-b border-outline-variant">Destacado Semanal</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-grid-gutter">{featured.slice(0,2).map((a:Article)=>(<Link key={a.id} href={`/articulo/${a.slug}`} className="group card-hover block"><span className="label-caps text-editorial-red block mb-2">{a.antetitulo||a.category}</span><h3 className="text-headline-md font-serif font-semibold leading-tight mb-3 group-hover:text-editorial-red transition-colors">{a.title}</h3>{a.excerpt&&<p className="text-body-md text-on-surface-variant line-clamp-3 mb-4">{a.excerpt}</p>}<div className="label-caps text-meta-slate">{a.author&&<span>Por {a.author}</span>}</div></Link>))}</div></section>}
          {convocatorias.length>0 && <section className="bg-surface-container-low border border-outline-variant p-8"><div className="flex justify-between items-center mb-8"><h2 className="text-headline-md font-serif font-semibold">Convocatorias para PYMEs</h2><Link href="/convocatorias" className="label-caps text-editorial-red hover:underline">VER TODAS</Link></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{convocatorias.map((c:any)=>(<div key={c.id} className="space-y-3"><h3 className="font-bold leading-tight">{c.title}</h3><p className="text-body-md text-on-surface-variant line-clamp-3">{c.description}</p>{c.cta_url&&<a href={c.cta_url} target="_blank" rel="noopener noreferrer" className="label-caps text-editorial-red hover:underline inline-block">{c.cta_text}</a>}</div>))}</div></section>}
          <section className="py-12"><h2 className="label-caps text-on-surface-variant mb-8">Voces que Inspiran</h2><div className="border-l-4 border-editorial-red pl-8 py-4"><p className="font-serif text-quote italic leading-relaxed mb-6">&ldquo;Somos un medio capaz de construir noticias que sí importan a los empresarios, potenciando la información con Inteligencia Artificial. Ese es nuestro verdadero alcance.&rdquo;</p><cite className="block not-italic"><strong className="font-bold">Vladimir Clavijo Galdino</strong><span className="label-caps text-meta-slate block mt-1">Director PYME Noticias</span></cite></div></section>
        </div>
        <aside className="w-full lg:w-80 lg:shrink-0 space-y-8">
          <div className="bg-surface-bright border border-outline-variant p-6"><div className="flex items-center gap-2 mb-6 text-editorial-red"><span className="text-xl">⚡</span><h2 className="label-caps">Última Hora</h2></div><div className="space-y-6">{breaking.length>0?breaking.map((a:Article)=>(<Link key={a.id} href={`/articulo/${a.slug}`} className="group block"><span className="label-caps text-meta-slate block mb-1">{a.published_at?new Date(a.published_at).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"}):"Reciente"}</span><h4 className="font-bold leading-tight group-hover:text-editorial-red transition-colors">{a.title}</h4></Link>)):<p className="text-meta-slate">No hay noticias de última hora.</p>}</div></div>
          <div className="bg-editorial-red text-white p-8"><h3 className="text-headline-md font-serif font-semibold mb-4">Únete a los PYMELOVERS</h3><p className="text-body-md opacity-90 mb-6">Recibe el análisis semanal que activa la economía de LATAM directamente en tu bandeja.</p><input type="email" placeholder="Tu correo electrónico" className="w-full bg-white text-on-surface px-4 py-3 mb-4"/><button className="w-full bg-ink-black text-white label-caps py-3 hover:opacity-90 transition-all">SUSCRIBIRME</button><p className="text-[10px] mt-4 opacity-70">Al suscribirte, aceptas nuestra política de privacidad.</p></div>
        </aside>
      </div>
    </main>
  </>);
}
