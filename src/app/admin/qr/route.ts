import type { NextRequest } from "next/server";
import { TIENDA } from "@/config/tienda";
import { esAdmin } from "@/lib/admin";
import { esLogoQr, svgQr } from "@/lib/qr";

// Serves the QR as SVG; the panel turns it into PNG in the browser (no image library on the server).
export async function GET(request: NextRequest) {
  if (!(await esAdmin())) return new Response("No autorizado", { status: 401 });

  const params = request.nextUrl.searchParams;
  const logo = params.get("logo");
  const conLogo = esLogoQr(logo) ? logo : undefined;
  const cabeceras: Record<string, string> = {
    "Content-Type": "image/svg+xml",
    "Cache-Control": "private, no-store",
  };
  if (params.has("descargar")) {
    cabeceras["Content-Disposition"] = `attachment; filename="qr-jaguar${conLogo ? `-${conLogo}` : ""}.svg"`;
  }
  return new Response(svgQr(TIENDA.urlQr, conLogo), { headers: cabeceras });
}
