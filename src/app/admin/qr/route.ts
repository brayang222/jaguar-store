import QRCode from "qrcode";
import type { NextRequest } from "next/server";
import { TIENDA } from "@/config/tienda";
import { esAdmin } from "@/lib/admin";

const OPCIONES = { margin: 4, errorCorrectionLevel: "M" } as const;

export async function GET(request: NextRequest) {
  if (!(await esAdmin())) return new Response("No autorizado", { status: 401 });

  const params = request.nextUrl.searchParams;
  const png = params.get("formato") === "png";
  const cabeceras: Record<string, string> = {
    "Content-Type": png ? "image/png" : "image/svg+xml",
    "Cache-Control": "private, no-store",
  };
  if (params.has("descargar")) {
    cabeceras["Content-Disposition"] = `attachment; filename="qr-jaguar.${png ? "png" : "svg"}"`;
  }

  const cuerpo = png
    ? new Uint8Array(await QRCode.toBuffer(TIENDA.urlQr, { ...OPCIONES, width: 2000 }))
    : await QRCode.toString(TIENDA.urlQr, { ...OPCIONES, type: "svg" });
  return new Response(cuerpo, { headers: cabeceras });
}
