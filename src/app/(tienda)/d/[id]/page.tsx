import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import { Canjear } from "@/components/Canjear";
import { TIENDA } from "@/config/tienda";
import { db } from "@/lib/db";

const fecha = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  dateStyle: "long",
  timeStyle: "short",
});

export default async function Descuento({ params }: PageProps<"/d/[id]">) {
  await connection(); // siempre consultar el estado actual
  const { id } = await params;
  const d = await db().descuento.findUnique({ where: { id } });
  if (!d) notFound();

  const usado = d.canjeadoEn !== null;
  const vencido = !usado && d.venceEn <= new Date();
  const bloqueado = !usado && !vencido && d.intentosClave >= TIENDA.maxIntentosClave;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600">{usado || vencido ? "Tu descuento era" : "Te tocó"}</p>
      <div className={usado || vencido ? "opacity-40" : ""}>
        <p className="text-6xl font-black">{d.porcentaje}%</p>
        <p className="text-2xl font-semibold">en {d.marca}</p>
        {d.condicion && <p className="mt-1 font-medium text-amber-700">{d.condicion}</p>}
      </div>

      {usado ? (
        <p className="rounded-xl bg-zinc-900 py-3 font-bold text-white">
          USADO
          <span className="block text-xs font-normal">{fecha.format(d.canjeadoEn!)}</span>
        </p>
      ) : vencido ? (
        <>
          <p className="rounded-xl bg-red-100 py-3 font-bold text-red-700">VENCIDO</p>
          <Link href="/" className="text-sm underline">Participar de nuevo</Link>
        </>
      ) : (
        <>
          <p className="text-sm">
            Válido hasta el <strong>{fecha.format(d.venceEn)}</strong>
          </p>
          <p className="text-xs text-zinc-500">
            Solo en la tienda de {TIENDA.ciudad}. No acumulable con otras promociones.
          </p>
          {bloqueado ? (
            <p className="text-sm text-red-600">Canje bloqueado por varios intentos fallidos.</p>
          ) : (
            <Canjear id={d.id} />
          )}
        </>
      )}
    </div>
  );
}
