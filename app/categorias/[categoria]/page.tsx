import { redirect } from "next/navigation";

type Props = { params: Promise<{ categoria: string }> };

// Ruta legada: /categorias/[categoria] ahora vive en /noticias?cat=...
export default async function CategoriaRedirect({ params }: Props) {
  const { categoria } = await params;
  if (categoria === "convocatorias") redirect("/convocatorias");
  redirect(`/noticias?cat=${categoria}`);
}
