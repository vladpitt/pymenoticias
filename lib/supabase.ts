import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export function createServerClient() {
  return createClient(url, serviceKey || anonKey, { auth: { persistSession: false } });
}
export function createBrowserClient() {
  return createClient(url, anonKey);
}
export type Article = { id: string; title: string; antetitulo: string | null; bajada: string | null; slug: string; content: string; excerpt: string | null; category: string; subcategories: string[] | null; tags: string[] | null; country: string; author: string | null; sources: string[] | null; status: string; featured: boolean; breaking: boolean; published_at: string | null; title_seo: string | null; keyword_principal: string | null; keywords_secundarias: string[] | null; metadescription: string | null; og_title: string | null; og_description: string | null; social_title: string | null; image_url: string | null; alt_image: string | null; image_filename: string | null; pie_foto: string | null; image_description: string | null; cta: string | null; faqs: Array<{question: string; answer: string}> | null; created_at: string; updated_at: string; };
