import { Isotipo, Nombre } from "@/components/Logo";
import { TIENDA } from "@/config/tienda";

/** Cabecera, tarjeta blanca y enlace a Instagram de las pantallas públicas. */
export function Marco({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <header className="mb-5 flex flex-col items-center gap-2 text-white">
        <Isotipo className="h-20" />
        <Nombre className="h-6" />
      </header>
      <main className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-sm">
        {children}
      </main>
      <a href={TIENDA.instagram} target="_blank" rel="noreferrer" className="mt-5 text-sm text-zinc-400 underline">
        Síguenos en Instagram
      </a>
    </div>
  );
}
