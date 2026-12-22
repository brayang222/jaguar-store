export type MarcaAdmin = {
  id: string;
  nombre: string;
  porcentaje: number;
  condicion: string | null;
  activa: boolean;
  dados: number;
  canjeados: number;
};

/** Suggestions for the condition field; any other text is allowed. */
export const CONDICIONES_SUGERIDAS = ["Llevando 2 prendas o más", "Llevando 3 prendas o más"];
