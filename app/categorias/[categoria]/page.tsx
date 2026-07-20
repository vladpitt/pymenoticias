import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase";
import type { Article } from "@/lib/supabase";

export const revalidate = 60;

type Props = { params: Promise<{ categoria: string }> };

// Debe coincidir exactamente con CATS en app/api/publish/route.ts
const CATEGORY_LABELS: Record<string, string> = {
  economia: "Economía",
  finanzas: "Finanzas",
  tecnologia: "Tecnología",
  liderazgo: "Liderazgo",
  mercados: "Mercados",
  entrevistas: "Entrevistas",
  opinion: "Opinión",
  emprendimiento: "Emprendimiento",
};

export async function generateMetadata({ params }: Props) {
  const { categoria } = await params;
  const label = CATEGORY_LABELS[categoria];
  return { title: label ? `${label} | PYME Noticias` : "PYME Noticias" };
}

export default async function CategoriaPage({ params }: Props) {
  const { categoria } = await params;

  if (categoria === "convocatorias") {
    redirect("/convocatorias");
  }

  const label = CATEGORY_LABELS[categoria];

  let articles: Article[] = [];
  if (label) {
    try {
      const sb = createServerClient();
      const { data } = await sb
        .from("articles")
        .select("*")
        .eq("status", "published")
        .eq("category", categoria)
        .order("published_at", { ascending: false });
      articles = data ?? [];
    } catch {
      articles = [];
    }
  }

  return (
    <>
      <section className="relative w-full bg-ink-black py-16 md:py-24">
        <div className="max-w-content mx-auto px-grid-margin">
          <span className="bg-editorial-red inline-block px-3 py-1 mb-4">
            <span className="text-white label-caps">Categoría</span>
          </span>
          <h1 className="text-white font-serif text-display-xl-mobile md:text-display-xl max-w-4xl mb-2">
            {label ?? "Categoría no encontrada"}
          </h1>
          <p className="text-surface-variant text-body-lg">
            {articles.length} artículo{articles.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        {!label ? (
          <p className="text-on-surface-variant text-body-lg">
            Esta categoría no existe.{" "}
            <Link href="/" className="text-editorial-red hover:underline">
              Volver al inicio
            </Link>
          </p>
        ) : articles.length === 0 ? (
          <p className="text-on-surface-variant text-body-lg">
            Todavía no hay artículos publicados en {label.toLowerCase()}.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid-gutter">
            {articles.map((a) => (
              <Link
                key={a.id}
                href={`/articulo/${a.slug}`}
                className="group card-hover block border-b border-outline-variant pb-6"
              >
                <span className="label-caps text-editorial-red block mb-2">
                  {a.antetitulo || label}
                </span>
                <h3 className="text-headline-md font-serif font-semibold leading-tight mb-3 group-hover:text-editorial-red transition-colors">
                  {a.title}
                </h3>
                {a.excerpt && (
                  <p className="text-body-md text-on-surface-variant line-clamp-3 mb-4">
                    {a.excerpt}
                  </p>
                )}
                <div className="label-caps text-meta-slate">
                  {a.author && <span>Por {a.author}</span>}
                  {a.published_at && (
                    <span className="ml-2">
                      {new Date(a.published_at).toLocaleDateString("es-CO", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
