export type EstadoDescuento = "vigente" | "bloqueado" | "canjeado" | "vencido";

export const ESTADOS: Record<EstadoDescuento, { titulo: string; singular: string; insignia: string; acento: string }> = {
  vigente: { titulo: "Vigentes", singular: "Vigente", insignia: "bg-[#4FB3FF] text-black", acento: "#4FB3FF" },
  bloqueado: { titulo: "Bloqueados", singular: "Bloqueado", insignia: "bg-[#FF7A1A] text-black", acento: "#FF7A1A" },
  canjeado: { titulo: "Canjeados", singular: "Canjeado", insignia: "bg-[#E4202B] text-white", acento: "#E4202B" },
  vencido: {
    titulo: "Vencidos",
    singular: "Vencido",
    insignia: "border border-[#3A3A3A] bg-[#1C1C1C] text-[#B5B5B5]",
    acento: "#8A8A8A",
  },
};

export const ORDEN_ESTADOS = Object.keys(ESTADOS) as EstadoDescuento[];

export function esEstado(valor?: string): valor is EstadoDescuento {
  return !!valor && valor in ESTADOS;
}

/** A discount row already shaped for display: decrypted cedula and formatted dates. */
export type FilaAdmin = {
  id: string;
  cedula: string;
  marca: string;
  porcentaje: number;
  condicion: string | null;
  registrado: string;
  vence: string;
  canjeadoEl: string | null;
  estado: EstadoDescuento;
};
