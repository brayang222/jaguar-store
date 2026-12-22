import { salir } from "@/actions/admin";
import { Isotipo, Nombre } from "@/components/Logo";

export function Encabezado() {
  return (
    <header className="mb-6 flex items-center justify-between gap-4 border-b border-[#262626] pb-4">
      <div className="flex items-center gap-3">
        <Isotipo className="h-10 w-9 text-white" />
        <Nombre className="hidden h-5 w-auto text-white sm:block" />
        <span className="rounded-full bg-[#1C1C1C] px-3 py-1 font-display text-xs tracking-wider text-[#8A8A8A]">PANEL</span>
      </div>
      <form action={salir}>
        <button className="enlace text-sm text-[#B5B5B5]">Salir</button>
      </form>
    </header>
  );
}
