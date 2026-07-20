import { createServerClient } from "@/lib/supabase";

export const revalidate = 60;
export const metadata = { title: "Convocatorias | PYME Noticias" };

type Convocatoria = {
  id: string;
  title: string;
  description: string | null;
  institution: string | null;
  amount: string | null;
  sector: string | null;
  support_type: string | null;
  deadline: string | null;
  cta_text: string | null;
  cta_url: string | null;
  coverage: string | null;
  max_per_project: string | null;
  status: string;
};

function formatDate(iso: string | null) {
  if (!iso) return "Sin fecha límite";
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ConvocatoriasPage() {
  let items: Convocatoria[] = [];
  try {
    const sb = createServerClient();
    const { data } = await sb
      .from("convocatorias")
      .select("*")
      .eq("status", "active")
      .order("deadline", { ascending: true });
    items = data ?? [];
  } catch {
    items = [];
  }

  return (
    <>
      <section className="relative w-full bg-ink-black py-16 md:py-24">
        <div className="max-w-content mx-auto px-grid-margin">
          <span className="bg-editorial-red inline-block px-3 py-1 mb-4">
            <span className="text-white label-caps">Oportunidades</span>
          </span>
          <h1 className="text-white font-serif text-display-xl-mobile md:text-display-xl max-w-4xl mb-2">
            Convocatorias para PYMEs
          </h1>
          <p className="text-surface-variant text-body-lg max-w-2xl">
            Financiamiento, formación y crecimiento para empresarios
            colombianos y latinoamericanos.
          </p>
        </div>
      </section>

      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        {items.length === 0 ? (
          <p className="text-on-surface-variant text-body-lg">
            No hay convocatorias activas en este momento.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid-gutter">
            {items.map((c) => (
              <div
                key={c.id}
                className="border border-outline-variant p-6 flex flex-col"
              >
                <span className="label-caps text-editorial-red block mb-2">
                  {c.institution || "Convocatoria"}
                  {c.amount ? ` · ${c.amount}` : ""}
                </span>
                <h3 className="text-headline-md font-serif font-semibold leading-tight mb-3">
                  {c.title}
                </h3>
                {c.description && (
                  <p className="text-body-md text-on-surface-variant line-clamp-3 mb-4 flex-1">
                    {c.description}
                  </p>
                )}
                <div className="label-caps text-meta-slate mb-4">
                  Cierra: {formatDate(c.deadline)}
                </div>
                {c.cta_url && (
                  <a
                    href={c.cta_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-caps text-editorial-red hover:underline"
                  >
                    {c.cta_text || "Ver convocatoria →"}
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
