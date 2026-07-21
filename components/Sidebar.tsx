import Link from "next/link";
import { createServerClient } from "@/lib/supabase";

async function getSidebarData() {
  try {
    const sb = createServerClient();
    const [editorR, videoR, podcastR, tiktokR, empresaR, gremioR] =
      await Promise.all([
        sb
          .from("articles")
          .select("title,slug,excerpt,columnist_id,columnists(name,photo_url,is_editor_chief)")
          .eq("status", "published")
          .eq("category", "opinion")
          .order("published_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        sb
          .from("videos")
          .select("*")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        sb
          .from("podcasts")
          .select("*")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        sb
          .from("tiktok_posts")
          .select("*")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(3),
        sb
          .from("especiales")
          .select("*")
          .eq("type", "empresa")
          .eq("status", "published")
          .order("week_date", { ascending: false })
          .limit(1)
          .maybeSingle(),
        sb
          .from("especiales")
          .select("*")
          .eq("type", "gremio")
          .eq("status", "published")
          .order("week_date", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
    return {
      editorial: editorR.data,
      video: videoR.data,
      podcast: podcastR.data,
      tiktok: tiktokR.data ?? [],
      empresa: empresaR.data,
      gremio: gremioR.data,
    };
  } catch {
    return {
      editorial: null,
      video: null,
      podcast: null,
      tiktok: [],
      empresa: null,
      gremio: null,
    };
  }
}

export default async function Sidebar() {
  const { editorial, video, podcast, tiktok, empresa, gremio } =
    await getSidebarData();

  return (
    <aside className="w-full lg:w-80 lg:shrink-0 space-y-8">
      {/* OPINIÓN */}
      <div className="bg-surface-bright border border-outline-variant p-6">
        <h2 className="label-caps text-editorial-red mb-4">Opinión</h2>
        {editorial ? (
          <Link href={`/articulo/${editorial.slug}`} className="group block">
            <span className="label-caps text-meta-slate block mb-2">
              Editor en Jefe
            </span>
            <h3 className="font-bold leading-tight mb-2 group-hover:text-editorial-red transition-colors">
              {editorial.title}
            </h3>
            {editorial.excerpt && (
              <p className="text-body-md text-on-surface-variant line-clamp-3 mb-2">
                {editorial.excerpt}
              </p>
            )}
            <span className="label-caps text-editorial-red">Leer más »</span>
          </Link>
        ) : (
          <p className="text-body-md text-meta-slate">
            Todavía no hay una columna de opinión publicada.
          </p>
        )}
      </div>

      {/* VIDEO & PODCAST */}
      {(video || podcast) && (
        <div className="bg-surface-bright border border-outline-variant p-6">
          <h2 className="label-caps text-on-surface-variant mb-4">
            Video &amp; Podcast
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {video && (
              <a
                href={`https://www.youtube.com/watch?v=${video.youtube_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-video bg-ink-black flex items-center justify-center text-white group"
              >
                {video.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={video.thumbnail_url}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <span className="label-caps px-2 text-center">
                    {video.title}
                  </span>
                )}
                <span className="absolute inset-0 flex items-center justify-center text-2xl">
                  ▶
                </span>
              </a>
            )}
            {podcast && (
              <a
                href={podcast.audio_url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-video bg-paper-cream border border-outline-variant flex flex-col items-center justify-center text-center p-2 group"
              >
                <span className="text-2xl mb-1">🎙️</span>
                <span className="label-caps text-meta-slate line-clamp-2">
                  {podcast.title}
                </span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* SOCIAL FEED */}
      <div className="bg-surface-bright border border-outline-variant p-6">
        <h2 className="label-caps text-on-surface-variant mb-4">
          Social Feed
        </h2>
        <div className="flex gap-3">
          <a
            href="https://youtube.com/@pymenoticias"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-ink-black text-white p-3 text-center"
          >
            <span className="block text-lg mb-1">▶</span>
            <span className="label-caps">YouTube</span>
          </a>
          <a
            href="https://tiktok.com/@pymenoticias"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-ink-black text-white p-3 text-center"
          >
            <span className="block text-lg mb-1">🎵</span>
            <span className="label-caps">TikTok</span>
          </a>
        </div>
        {tiktok.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {tiktok.map((t: any) => (
              <a
                key={t.id}
                href={t.tiktok_url}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-[9/16] bg-ink-black block"
              >
                {t.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.thumbnail_url}
                    alt={t.caption ?? "TikTok"}
                    className="w-full h-full object-cover"
                  />
                )}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* EMPRESA / GREMIO DE LA SEMANA */}
      {(empresa || gremio) && (
        <div className="space-y-4">
          {empresa && (
            <div className="border border-outline-variant p-6">
              <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-3">
                Empresa de la Semana
              </span>
              <h3 className="font-bold leading-tight mb-1">{empresa.name}</h3>
              {empresa.short_description && (
                <p className="text-body-md text-on-surface-variant line-clamp-3 mb-2">
                  {empresa.short_description}
                </p>
              )}
              <Link
                href={`/especiales/${empresa.slug}`}
                className="label-caps text-editorial-red hover:underline"
              >
                Ver perfil »
              </Link>
            </div>
          )}
          {gremio && (
            <div className="border border-outline-variant p-6">
              <span className="bg-editorial-red text-white label-caps inline-block px-2 py-1 mb-3">
                Gremio de la Semana
              </span>
              <h3 className="font-bold leading-tight mb-1">{gremio.name}</h3>
              {gremio.short_description && (
                <p className="text-body-md text-on-surface-variant line-clamp-3 mb-2">
                  {gremio.short_description}
                </p>
              )}
              <Link
                href={`/especiales/${gremio.slug}`}
                className="label-caps text-editorial-red hover:underline"
              >
                Ver perfil »
              </Link>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
