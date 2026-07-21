import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import Reveal from "@/components/Reveal";

export const revalidate = 60;
export const metadata = { title: "Especiales | PYME Noticias" };

export default async function EspecialesPage() {
  let empresas: any[] = [];
  let gremios: any[] = [];
  try {
    const sb = createServerClient();
    const { data } = await sb
      .from("especiales")
      .select("*")
      .eq("status", "published")
      .order("week_date", { ascending: false });
    empresas = (data ?? []).filter((e) => e.type === "empresa");
    gremios = (data ?? []).filter((e) => e.type === "gremio");
  } catch {}

  return (
    <>
      <section className="bg-ink-black py-12 md:py-16">
        <div className="max-w-content mx-auto px-grid-margin">
          <h1 className="text-white font-serif font-bold text-headline-lg md:text-display-xl-mobile">
            Empresas y Gremios Destacados
          </h1>
        </div>
      </section>
      <main className="max-w-content mx-auto px-grid-margin py-section-gap space-y-16">
        {empresas.length === 0 && gremios.length === 0 ? (
          <p className="text-on-surface-variant text-body-lg">
            Todavía no hay perfiles publicados. Muy pronto encontrarás aquí a
            las empresas y gremios que destacan cada semana en el ecosistema
            PYME.
          </p>
        ) : (
          <>
            {empresas.map((e, i) => (
              <Reveal key={e.id} delay={i*100}><div className="flex flex-col md:flex-row gap-8">
                <div className="img-zoom w-full md:w-64 aspect-video bg-surface-container shrink-0">
                  {e.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={e.image_url} alt={e.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div>
                  <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-3">
                    Empresa
                  </span>
                  <h2 className="text-headline-md font-serif font-semibold mb-2">
                    Empresa de la Semana: {e.name}
                  </h2>
                  <p className="text-body-md text-on-surface-variant mb-3">{e.short_description}</p>
                  <Link href={`/especiales/${e.slug}`} className="label-caps text-editorial-red hover:underline">
                    Read more »
                  </Link>
                </div>
              </div></Reveal>
            ))}
            {gremios.map((g, i) => (
              <Reveal key={g.id} delay={i*100}><div className="flex flex-col md:flex-row gap-8">
                <div className="img-zoom w-full md:w-64 aspect-video bg-surface-container shrink-0">
                  {g.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.image_url} alt={g.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div>
                  <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-3">
                    Gremio
                  </span>
                  <h2 className="text-headline-md font-serif font-semibold mb-2">
                    Gremio de la Semana: {g.name}
                  </h2>
                  <p className="text-body-md text-on-surface-variant mb-3">{g.short_description}</p>
                  <Link href={`/especiales/${g.slug}`} className="label-caps text-editorial-red hover:underline">
                    Read more »
                  </Link>
                </div>
              </div></Reveal>
            ))}
          </>
        )}
      </main>
    </>
  );
}
