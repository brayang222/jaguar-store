import { Isotipo } from "@/components/Logo";
import { TIENDA } from "@/config/tienda";

export function Logo({ ancho = 56, color = "#FFFFFF" }: { ancho?: number; color?: string }) {
  return (
    <span style={{ color, width: ancho, height: Math.round((ancho * 482) / 430), display: "block" }}>
      <Isotipo className="block size-full" />
    </span>
  );
}

export function Instagram() {
  return (
    <div className="absolute inset-x-0 bottom-3.5 flex justify-center">
      <a href={TIENDA.instagram} target="_blank" rel="noreferrer" className="enlace gap-2 text-[15px] text-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" />
        </svg>
        Síguenos en Instagram
      </a>
    </div>
  );
}

/** Fondo de rayos que giran. */
export function Rayos({ color, left, top }: { color: string; left: number; top: number }) {
  return (
    <div
      className="rayos absolute"
      style={{
        left: `calc(50% + ${left - 195}px)`, // left está medido sobre el lienzo de 390
        top,
        width: 1120,
        height: 1120,
        background: `repeating-conic-gradient(${color} 0deg 9deg,transparent 9deg 18deg)`,
      }}
    />
  );
}
