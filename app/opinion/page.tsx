import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import Reveal from "@/components/Reveal";

export const revalidate = 60;
export const metadata = { title: "Opinión | PYME Noticias" };

export default async function OpinionPage() {
  let editorial: any = null;
  let columnists: any[] = [];
  try {
    const sb = createServerClient();
    const [editorialR, columnistsR] = await Promise.all([
      sb
        .from("articles")
        .select("*, columnists(name, role, photo_url)")
        .eq("status", "published")
        .eq("category", "opinion")
        .order("published_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      sb.from("columnists").select("*").eq("status", "active").order("display_order"),
    ]);
    editorial = editorialR.data;
    columnists = columnistsR.data ?? [];
  } catch {}

  const editorChief = columnists.find((c) => c.is_editor_chief);
  const guests = columnists.filter((c) => !c.is_editor_chief);

  return (
    <>
      <section className="bg-ink-black py-12 md:py-16">
        <div className="max-w-content mx-auto px-grid-margin">
          <h1 className="text-white font-serif font-bold text-headline-lg md:text-display-xl-mobile">
            Opinión
          </h1>
        </div>
      </section>
      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        {editorial && editorChief ? (
          <div className="flex flex-col md:flex-row gap-8 border-b border-outline-variant pb-12 mb-12">
            <div className="w-full md:w-48 shrink-0">
              <div className="w-32 h-32 rounded-full bg-surface-container overflow-hidden">
                {editorChief.photo_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={editorChief.photo_url} alt={editorChief.name} className="w-full h-full object-cover" />
                )}
              </div>
            </div>
            <div>
              <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-3">
                Columna del Editor en Jefe
              </span>
              <p className="label-caps text-meta-slate mb-1">{editorChief.name}</p>
              <h2 className="text-headline-md font-serif font-semibold mb-3">
                {editorial.title}
              </h2>
              <p className="text-body-md text-on-surface-variant mb-4 line-clamp-4">
                {editorial.excerpt}
              </p>
              <Link href={`/articulo/${editorial.slug}`} className="label-caps text-editorial-red hover:underline">
                Leer más »
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-on-surface-variant text-body-lg mb-12">
            Todavía no hay una columna de opinión publicada.
          </p>
        )}

        {guests.length > 0 && (
          <>
            <h2 className="label-caps text-editorial-red mb-8">Columnistas Invitados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid-gutter">
              {guests.map((c, i) => (
                <Reveal key={c.id} delay={i*80}><div>
                  <div className="w-16 h-16 rounded-full bg-surface-container overflow-hidden mb-3">
                    {c.photo_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.photo_url} alt={c.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <h3 className="font-bold">{c.name}</h3>
                  {c.role && <p className="label-caps text-meta-slate">{c.role}</p>}
                  {c.bio && <p className="text-body-md text-on-surface-variant mt-2 line-clamp-3">{c.bio}</p>}
                </div></Reveal>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
