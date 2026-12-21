import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { env } from "./env";

export function hashCedula(cedula: string): string {
  return createHmac("sha256", env("CEDULA_SECRET")).update(cedula).digest("hex");
}

/** Comparación en tiempo constante. */
export function iguales(a: string, b: string): boolean {
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(a), h(b));
}

function claveCifrado(): Buffer {
  const clave = Buffer.from(env("CEDULA_ENC_KEY"), "hex");
  if (clave.length !== 32) throw new Error("CEDULA_ENC_KEY debe ser 32 bytes en hexadecimal (64 caracteres)");
  return clave;
}

/** AES-256-GCM. Formato: iv.tag.texto (base64). */
export function cifrarCedula(cedula: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", claveCifrado(), iv);
  const texto = Buffer.concat([cipher.update(cedula, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), texto].map((b) => b.toString("base64")).join(".");
}

export function descifrarCedula(valor: string): string {
  const [iv, tag, texto] = valor.split(".").map((p) => Buffer.from(p, "base64"));
  const decipher = createDecipheriv("aes-256-gcm", claveCifrado(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(texto), decipher.final()]).toString("utf8");
}
