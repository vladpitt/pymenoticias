// Debe coincidir exactamente con CATS en app/api/publish/route.ts
export const CATEGORY_LABELS: Record<string, string> = {
  economia: "Economía",
  finanzas: "Finanzas",
  tecnologia: "Tecnología",
  liderazgo: "Liderazgo",
  mercados: "Mercados",
  entrevistas: "Entrevistas",
  opinion: "Opinión",
  emprendimiento: "Emprendimiento",
};

export function categoryLabel(slug: string | null | undefined): string {
  if (!slug) return "";
  return CATEGORY_LABELS[slug] ?? slug;
}
