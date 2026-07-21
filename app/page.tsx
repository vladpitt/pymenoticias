import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import type { Article } from "@/lib/supabase";
import HeroCarousel from "@/components/HeroCarousel";
import Sidebar from "@/components/Sidebar";
import Reveal from "@/components/Reveal";
import { categoryLabel } from "@/lib/categories";

export const revalidate = 60;

async function getData() {
  try {
    const sb = createServerClient();
    const [slidesR, destacadasR] = await Promise.all([
      sb
        .from("articles")
        .select("id,slug,title,category,image_url")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(5),
      sb
        .from("articles")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .range(5, 10),
    ]);
    const slides = (slidesR.data ?? []).map((s) => ({
      ...s,
      category: categoryLabel(s.category),
    }));
    return { slides, destacadas: destacadasR.data ?? [] };
  } catch {
    return { slides: [], destacadas: [] };
  }
}

export default async function Home() {
  const { slides, destacadas } = await getData();

  return (
    <>
      <HeroCarousel slides={slides} />

      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <h2 className="label-caps text-editorial-red mb-6 pb-2 border-b border-outline-variant">
              Noticias Destacadas
            </h2>
            {destacadas.length === 0 ? (
              <p className="text-on-surface-variant text-body-lg">
                Todavía no hay artículos publicados.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid-gutter">
                {destacadas.map((a: Article, i: number) => (
                  <Reveal key={a.id} delay={i * 80}>
                    <Link
                      href={`/articulo/${a.slug}`}
                      className="group card-hover block"
                    >
                      <div className="img-zoom aspect-video bg-surface-container mb-3">
                        {a.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={a.image_url}
                            alt={a.alt_image || a.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-surface-container" />
                        )}
                      </div>
                      <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-2">
                        {categoryLabel(a.category)}
                      </span>
                      <h3 className="font-bold leading-tight group-hover:text-editorial-red transition-colors">
                        {a.title}
                      </h3>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
          <Reveal delay={150}>
            <Sidebar />
          </Reveal>
        </div>
      </main>
    </>
  );
}
