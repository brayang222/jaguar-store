import { Link } from "next-view-transitions";
import { salir } from "@/actions/admin";
import { Isotipo, Nombre } from "@/components/Logo";

const SECCIONES = [
  { clave: "descuentos", titulo: "Descuentos", href: "/admin" },
  { clave: "marcas", titulo: "Marcas", href: "/admin/marcas" },
] as const;

export function Encabezado({ actual = "descuentos" }: { actual?: (typeof SECCIONES)[number]["clave"] }) {
  return (
    <header className="mb-6 border-b border-[#262626] pb-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Isotipo className="h-10 w-9 text-white" />
          <Nombre className="hidden h-5 w-auto text-white sm:block" />
          <span className="rounded-full bg-[#1C1C1C] px-3 py-1 font-display text-xs tracking-wider text-[#8A8A8A]">PANEL</span>
        </div>
        <form action={salir}>
          <button className="enlace text-sm text-[#B5B5B5]">Salir</button>
        </form>
      </div>
      <nav aria-label="Secciones del panel" className="mt-4 flex gap-2">
        {SECCIONES.map((s) => (
          <Link
            key={s.clave}
            href={s.href}
            aria-current={s.clave === actual ? "page" : undefined}
            className={`toque rounded-full px-4 py-2 font-display text-sm ${
              s.clave === actual ? "bg-white text-black" : "bg-[#1C1C1C] text-[#B5B5B5] hover:text-white"
            }`}
          >
            {s.titulo}
          </Link>
        ))}
      </nav>
    </header>
  );
}
