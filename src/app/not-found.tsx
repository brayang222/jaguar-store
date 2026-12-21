import { Link } from "next-view-transitions";
import { Marco } from "@/components/Marco";

export default function NoEncontrado() {
  return (
    <Marco>
      <h1 className="text-xl font-bold">Este descuento ya no existe</h1>
      <p className="my-3 text-sm text-zinc-600">Puede que haya vencido.</p>
      <Link href="/" className="underline">Volver al inicio</Link>
    </Marco>
  );
}
