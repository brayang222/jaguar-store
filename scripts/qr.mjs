// Uso: npm run qr -- https://direccion-final.netlify.app
import { mkdir } from "node:fs/promises";
import QRCode from "qrcode";

const url = process.argv[2];
if (!url?.startsWith("https://")) {
  console.error("Uso: npm run qr -- https://direccion-final");
  process.exit(1);
}
await mkdir("qr", { recursive: true });
await QRCode.toFile("qr/qr.png", url, { width: 2000, margin: 4 });
await QRCode.toFile("qr/qr.svg", url, { type: "svg", margin: 4 });
console.log("Listo: qr/qr.png y qr/qr.svg");
