import { Link } from "next-view-transitions";

type Props = { pagina: number; paginas: number; desde: number; hasta: number; total: number; enlace: (p: number) => string };

const boton =
  "inline-flex h-11 items-center rounded-xl border border-[#333] bg-[#141414] px-4 font-bold text-white no-underline hover:border-[#4A4A4A] hover:text-white";

export function Paginacion({ pagina, paginas, desde, hasta, total, enlace }: Props) {
  return (
    <nav aria-label="Paginación" className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-[#8A8A8A]">
        {total === 0 ? "0 resultados" : `Mostrando ${desde}–${hasta} de ${total}`}
      </span>
      <div className="flex items-center gap-2">
        {pagina > 1 && (
          <Link href={enlace(pagina - 1)} className={boton}>
            ← Anterior
          </Link>
        )}
        <span className="px-2 text-[#B5B5B5]">
          Página {pagina} de {paginas}
        </span>
        {pagina < paginas && (
          <Link href={enlace(pagina + 1)} className={boton}>
            Siguiente →
          </Link>
        )}
      </div>
    </nav>
  );
}
