import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

// NOTA: reconstrucción temporal — pendiente de confirmar contra el código
// fuente real en Vercel (Source > api/revalidate/route.ts). Bajo riesgo:
// este endpoint solo invalida caché, no escribe datos.
export async function POST(req: NextRequest) {
  const key = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!key || key !== process.env.NEWSROOM_API_KEY) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const path = body.path || "/";
    revalidatePath(path);
    return NextResponse.json({ success: true, revalidated: path });
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
