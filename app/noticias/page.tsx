import Link from "next/link";
import { createServerClient } from "@/lib/supabase";
import type { Article } from "@/lib/supabase";
import { CATEGORY_LABELS, categoryLabel } from "@/lib/categories";
import Sidebar from "@/components/Sidebar";
import Reveal from "@/components/Reveal";

export const revalidate = 60;
export const metadata = { title: "Noticias | PYME Noticias" };

const PAGE_SIZE = 12;

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type Props = {
  searchParams: Promise<{ cat?: string; page?: string }>;
};

export default async function NoticiasPage({ searchParams }: Props) {
  const { cat, page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page || "1", 10) || 1);
  const from = (currentPage - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let articles: Article[] = [];
  let total = 0;
  let masLeidas: Pick<Article, "id" | "slug" | "title" | "category" | "published_at">[] = [];

  try {
    const sb = createServerClient();
    let query = sb
      .from("articles")
      .select("*", { count: "exact" })
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .range(from, to);
    if (cat) query = query.eq("category", cat);

    const [listR, masLeidasR] = await Promise.all([
      query,
      sb
        .from("articles")
        .select("id,slug,title,category,published_at")
        .eq("status", "published")
        .order("views", { ascending: false })
        .limit(3),
    ]);
    articles = listR.data ?? [];
    total = listR.count ?? 0;
    masLeidas = masLeidasR.data ?? [];
  } catch {
    articles = [];
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const categorySlugs = Object.keys(CATEGORY_LABELS);

  return (
    <>
      <section className="bg-ink-black py-12 md:py-16">
        <div className="max-w-content mx-auto px-grid-margin">
          <h1 className="text-white font-serif font-bold text-headline-lg md:text-display-xl-mobile">
            Listado de Noticias{cat ? `: ${categoryLabel(cat)}` : ""}
          </h1>
        </div>
      </section>

      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-8">
              <Link
                href="/noticias"
                className={`label-caps px-3 py-1.5 border ${
                  !cat
                    ? "bg-editorial-red text-white border-editorial-red"
                    : "border-outline-variant text-on-surface-variant hover:border-editorial-red"
                }`}
              >
                Todas
              </Link>
              {categorySlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/noticias?cat=${slug}`}
                  className={`label-caps px-3 py-1.5 border ${
                    cat === slug
                      ? "bg-editorial-red text-white border-editorial-red"
                      : "border-outline-variant text-on-surface-variant hover:border-editorial-red"
                  }`}
                >
                  {CATEGORY_LABELS[slug]}
                </Link>
              ))}
            </div>

            {articles.length === 0 ? (
              <p className="text-on-surface-variant text-body-lg">
                No hay artículos {cat ? `en ${categoryLabel(cat)}` : "publicados"}.
              </p>
            ) : (
              <div className="space-y-8">
                {articles.map((a, i) => (
                  <Reveal key={a.id} delay={Math.min(i, 6) * 60}>
                    <Link
                      href={`/articulo/${a.slug}`}
                      className="group flex flex-col sm:flex-row gap-5 border-b border-outline-variant pb-8"
                    >
                      <div className="img-zoom w-full sm:w-48 aspect-video bg-surface-container shrink-0">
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
                      <div>
                        <h3 className="text-headline-md font-serif font-semibold leading-tight mb-2 group-hover:text-editorial-red transition-colors">
                          {a.title}
                        </h3>
                        {a.excerpt && (
                          <p className="text-body-md text-on-surface-variant line-clamp-2 mb-3">
                            {a.excerpt}
                          </p>
                        )}
                        <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mr-2">
                          {categoryLabel(a.category)}
                        </span>
                        <span className="label-caps text-meta-slate">
                          {formatDate(a.published_at)}
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex gap-2 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={`/noticias?${cat ? `cat=${cat}&` : ""}page=${p}`}
                    className={`w-9 h-9 flex items-center justify-center border label-caps ${
                      p === currentPage
                        ? "bg-editorial-red text-white border-editorial-red"
                        : "border-outline-variant hover:border-editorial-red"
                    }`}
                  >
                    {p}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="w-full lg:w-80 lg:shrink-0 space-y-8">
            {masLeidas.length > 0 && (
              <div className="bg-surface-bright border border-outline-variant p-6">
                <h2 className="label-caps text-on-surface-variant mb-4">
                  Más Leídas
                </h2>
                <div className="space-y-4">
                  {masLeidas.map((a, i) => (
                    <Link
                      key={a.id}
                      href={`/articulo/${a.slug}`}
                      className="group flex gap-3"
                    >
                      <span className="font-serif font-bold text-headline-md text-outline-variant">
                        {i + 1}
                      </span>
                      <div>
                        <span className="label-caps text-editorial-red block mb-1">
                          {categoryLabel(a.category)}
                        </span>
                        <h4 className="font-bold leading-tight text-sm group-hover:text-editorial-red transition-colors">
                          {a.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <Sidebar />
          </div>
        </div>
      </main>
    </>
  );
}
