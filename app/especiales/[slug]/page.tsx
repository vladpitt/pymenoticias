import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export default async function EspecialDetailPage({ params }: Props) {
  const { slug } = await params;
  let especial: any = null;
  try {
    const sb = createServerClient();
    const { data } = await sb.from("especiales").select("*").eq("slug", slug).eq("status", "published").single();
    especial = data;
  } catch {}
  if (!especial) notFound();

  return (
    <>
      <section className="relative w-full bg-ink-black py-16 md:py-24">
        <div className="max-w-content mx-auto px-grid-margin">
          <span className="bg-editorial-red inline-block px-3 py-1 mb-4">
            <span className="text-white label-caps">
              {especial.type === "empresa" ? "Empresa de la Semana" : "Gremio de la Semana"}
            </span>
          </span>
          <h1 className="text-white font-serif text-display-xl-mobile md:text-display-xl max-w-4xl">
            {especial.name}
          </h1>
        </div>
      </section>
      <main className="max-w-content mx-auto px-grid-margin py-section-gap max-w-[720px]">
        {especial.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={especial.image_url} alt={especial.name} className="w-full mb-8" />
        )}
        {especial.content ? (
          <div className="prose-pyme text-body-lg leading-relaxed whitespace-pre-line">{especial.content}</div>
        ) : (
          <p className="text-body-lg text-on-surface-variant">{especial.short_description}</p>
        )}
        {especial.website_url && (
          <a
            href={especial.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 label-caps text-editorial-red hover:underline"
          >
            Visitar sitio web »
          </a>
        )}
      </main>
    </>
  );
}
