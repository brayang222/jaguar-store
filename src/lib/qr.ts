import "server-only";
import QRCode from "qrcode";
import { ISOTIPO } from "@/components/Logo";

export const LOGOS_QR = ["rojo", "negro"] as const;
export type LogoQr = (typeof LOGOS_QR)[number];

export function esLogoQr(valor: string | null): valor is LogoQr {
  return LOGOS_QR.includes(valor as LogoQr);
}

const MARGEN = 4; // Quiet zone in modules: scanners need it to find the code.
const COLORES: Record<LogoQr, { fondo: string; jaguar: string }> = {
  rojo: { fondo: "#E4202B", jaguar: "#FFFFFF" },
  negro: { fondo: "#FFFFFF", jaguar: "#0A0A0A" },
};

/** Store QR as SVG, optionally with the jaguar in the center. */
export function svgQr(url: string, logo?: LogoQr): string {
  // A logo hides part of the code: level H tolerates ~30% damage, M only ~15%.
  const qr = QRCode.create(url, { errorCorrectionLevel: logo ? "H" : "M" });
  const n = qr.modules.size;
  const total = n + 2 * MARGEN;

  let modulos = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qr.modules.get(y, x)) modulos += `M${x + MARGEN} ${y + MARGEN}h1v1h-1z`;
    }
  }

  let centro = "";
  if (logo) {
    // The badge covers ~24% of the width, well inside what level H can recover.
    const lado = n * 0.24;
    const c = total / 2;
    const x0 = c - lado / 2;
    const escala = (lado * 0.78) / ISOTIPO.alto;
    const { fondo, jaguar } = COLORES[logo];
    const trazos = ISOTIPO.trazos.map((d) => `<path d="${d}"/>`).join("");
    centro =
      `<rect x="${x0 - 0.6}" y="${x0 - 0.6}" width="${lado + 1.2}" height="${lado + 1.2}" rx="1.4" fill="#FFFFFF"/>` +
      `<rect x="${x0}" y="${x0}" width="${lado}" height="${lado}" rx="1" fill="${fondo}"/>` +
      `<g fill="${jaguar}" fill-rule="evenodd" transform="translate(${c - (ISOTIPO.ancho * escala) / 2} ${c - (ISOTIPO.alto * escala) / 2}) scale(${escala}) translate(${-ISOTIPO.x} ${-ISOTIPO.y})">${trazos}</g>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    `<rect width="${total}" height="${total}" fill="#FFFFFF"/>` +
    `<path fill="#0A0A0A" d="${modulos}"/>${centro}</svg>`
  );
}
