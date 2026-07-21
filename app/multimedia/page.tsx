import { createServerClient } from "@/lib/supabase";
import Reveal from "@/components/Reveal";

export const revalidate = 60;
export const metadata = { title: "Multimedia | PYME Noticias" };

function formatDuration(seconds: number | null) {
  if (!seconds) return "";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default async function MultimediaPage() {
  let videos: any[] = [];
  let tiktoks: any[] = [];
  let podcasts: any[] = [];
  try {
    const sb = createServerClient();
    const [videosR, tiktoksR, podcastsR] = await Promise.all([
      sb.from("videos").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(9),
      sb.from("tiktok_posts").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(10),
      sb.from("podcasts").select("*").eq("status", "published").order("published_at", { ascending: false }),
    ]);
    videos = videosR.data ?? [];
    tiktoks = tiktoksR.data ?? [];
    podcasts = podcastsR.data ?? [];
  } catch {}

  const hasContent = videos.length > 0 || tiktoks.length > 0 || podcasts.length > 0;

  return (
    <>
      <section className="bg-ink-black py-12 md:py-16">
        <div className="max-w-content mx-auto px-grid-margin">
          <h1 className="text-white font-serif font-bold text-headline-lg md:text-display-xl-mobile">
            Multimedia
          </h1>
        </div>
      </section>
      <main className="max-w-content mx-auto px-grid-margin py-section-gap">
        {!hasContent && (
          <p className="text-on-surface-variant text-body-lg mb-12">
            Estamos preparando el canal de YouTube, el feed de TikTok y los
            podcasts de PYME NOTICIAS. Vuelve pronto.
          </p>
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-section-gap">
            {videos.length > 0 && (
              <section>
                <h2 className="label-caps text-editorial-red mb-6 pb-2 border-b border-outline-variant">
                  Canal de YouTube
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {videos.map((v, i) => (
                    <Reveal key={v.id} delay={i*60}><a
                      href={`https://www.youtube.com/watch?v=${v.youtube_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative aspect-video bg-ink-black block overflow-hidden"
                    >
                      {v.thumbnail_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={v.thumbnail_url}
                          alt={v.title}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                      <span className="absolute inset-0 flex items-center justify-center text-white text-2xl">▶</span>
                      <span className="absolute bottom-2 left-2 right-2 label-caps text-white bg-black/60 px-2 py-1 line-clamp-1">
                        {v.title}
                      </span>
                    </a></Reveal>
                  ))}
                </div>
              </section>
            )}

            {tiktoks.length > 0 && (
              <section>
                <h2 className="label-caps text-editorial-red mb-6 pb-2 border-b border-outline-variant">
                  TikTok Feed
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {tiktoks.map((t) => (
                    <a
                      key={t.id}
                      href={t.tiktok_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aspect-[9/16] bg-ink-black block overflow-hidden"
                    >
                      {t.thumbnail_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={t.thumbnail_url} alt={t.caption ?? "TikTok"} className="w-full h-full object-cover" />
                      )}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          {podcasts.length > 0 && (
            <aside className="w-full lg:w-80 lg:shrink-0">
              <h2 className="label-caps text-editorial-red mb-6 pb-2 border-b border-outline-variant">
                Podcasts
              </h2>
              <div className="space-y-4">
                {podcasts.map((p) => (
                  <a
                    key={p.id}
                    href={p.audio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 border border-outline-variant p-3 hover:border-editorial-red transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-editorial-red text-white flex items-center justify-center shrink-0">
                      ▶
                    </span>
                    <div>
                      <p className="font-bold text-sm leading-tight">
                        {p.episode_number ? `Episodio ${p.episode_number}: ` : ""}
                        {p.title}
                      </p>
                      <p className="label-caps text-meta-slate">
                        {new Date(p.published_at).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                        {p.duration_seconds ? ` · ${formatDuration(p.duration_seconds)}` : ""}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </aside>
          )}
        </div>
      </main>
    </>
  );
}
