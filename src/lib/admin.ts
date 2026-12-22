import "server-only";
import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { env } from "./env";
import { iguales } from "./seguridad";

export const COOKIE_ADMIN = "admin";
export const HORAS_SESION = 8;

function firmar(exp: number): string {
  return createHmac("sha256", env("CEDULA_SECRET")).update(`admin:${exp}:${adminPin()}`).digest("hex");
}

export function crearSesion(): { valor: string; expira: Date } {
  const exp = Date.now() + HORAS_SESION * 3_600_000;
  return { valor: `${exp}.${firmar(exp)}`, expira: new Date(exp) };
}

export async function esAdmin(): Promise<boolean> {
  const valor = (await cookies()).get(COOKIE_ADMIN)?.value ?? "";
  const [exp, firma] = valor.split(".");
  if (!exp || !firma || !/^\d+$/.test(exp) || Number(exp) <= Date.now()) return false;
  try {
    return iguales(firma, firmar(Number(exp)));
  } catch {
    // A secret went missing after the cookie was issued: show the login instead of crashing the page.
    return false;
  }
}

export function adminPin(): string {
  const pin = env("ADMIN_PIN");
  if (pin.length < 12) throw new Error("ADMIN_PIN debe tener mínimo 12 caracteres");
  // The store key is shared with every seller: reusing it here would let them read every cedula.
  if (pin === process.env.STORE_PIN) throw new Error("ADMIN_PIN debe ser distinta de STORE_PIN");
  return pin;
}
