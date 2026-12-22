import { redirect } from "next/navigation";

// Temporary until the store landing exists: the discount form lives at /qr.
export default function Inicio() {
  redirect("/qr");
}
