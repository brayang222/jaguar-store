import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { iguales } from "@/lib/seguridad";

export async function GET(request: Request) {
  const auth = request.headers.get("authorization") ?? "";
  if (!iguales(auth, `Bearer ${env("CRON_SECRET")}`)) {
    return new Response("No autorizado", { status: 401 });
  }
  const { count } = await db().descuento.deleteMany({ where: { venceEn: { lte: new Date() } } });
  return Response.json({ borrados: count });
}
