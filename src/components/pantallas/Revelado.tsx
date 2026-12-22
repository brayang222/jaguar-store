"use client";

import { useEffect, useRef, useState } from "react";
import { useTransitionRouter } from "next-view-transitions";
import { Logo, Rayos } from "@/components/jaguar/Marca";
import { Arriba, Pantalla } from "@/components/jaguar/Pantalla";
import { Serrania } from "@/components/jaguar/Serrania";
import { tamano } from "@/lib/formato";

type Props = { id: string; marca: string; porcentaje: number; condicion: string | null; vence: string; marcas: string[] };

const FILA = 84;
const COLORES = ["#FFFFFF", "#FF7A1A", "#0A0A0A"];
const LUGARES = [[-172,-190],[-128,-222],[-150,-120],[-178,-60],[-168,20],[-176,92],[-150,150],[-120,196],[-66,-172],[62,-206],[120,-226],[168,-180],[140,-128],[178,-80],[172,4],[178,70],[152,132],[176,176],[112,204],[40,214],[-30,196],[-96,-150],[100,-160],[-184,210],[150,-30],[-150,-20]];
const PIEZAS = LUGARES.map(([x, y], i) => {
  const bola = i % 4 === 3;
  return {
    left: -6, top: -6, width: bola ? 13 : 10, height: bola ? 13 : 20,
    borderRadius: bola ? "50%" : 2, background: COLORES[i % 3],
    transform: `translate(${x}px,${y}px) rotate(${i * 47}deg)`,
  } as const;
});

const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Bombillos() {
  return (
    <div aria-hidden="true" className="flex justify-between">
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className={`${i % 2 ? "b1" : "b0"} size-2.5 rounded-full bg-white`} />
      ))}
    </div>
  );
}

/** Primera vez que se ve el descuento: ruleta de marcas que frena en la ganadora. */
export function Revelado({ id, marca, porcentaje, condicion, vence, marcas }: Props) {
  const router = useTransitionRouter();
  const [fase, setFase] = useState<"espera" | "girando" | "ganado">("espera");
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(reloj.current), []);

  const lista = marcas.includes(marca) ? marcas : [...marcas, marca];
  const n = lista.length;
  const filas = [lista[n - 1], "¿ ? ?", ...lista, ...lista, ...lista, lista[0], lista[1 % n]];
  const meta = 2 + n * 2 + lista.indexOf(marca); // la ganadora en la tercera vuelta, en el centro
  const fila = fase === "espera" ? 1 : meta;
  const rollo = {
    transform: `translateY(${-(fila - 1) * FILA}px)`,
    transition: fase === "girando" ? "transform 3.2s cubic-bezier(.12,.72,.14,1)" : undefined,
  };

  const ganar = () => {
    clearTimeout(reloj.current);
    setFase("ganado");
    window.scrollTo({ top: 0 });
    if (!quieto() && navigator.vibrate) navigator.vibrate([40, 30, 90]);
  };
  const girar = () => {
    if (quieto()) return ganar();
    setFase("girando");
    reloj.current = setTimeout(ganar, 3600);
  };

  if (fase === "ganado") {
    const enMarca = `en ${marca}`;
    return (
      <Pantalla>
        <div aria-hidden="true" className="inunda absolute top-[-226px] left-[calc(50%-600px)] size-[1200px] rounded-full bg-[#E4202B]" />
        <div aria-hidden="true" className="absolute top-0 left-0 h-[640px] w-full overflow-hidden">
          <Rayos color="#CC1720" left={-365} top={-270} />
        </div>
        <Arriba>
          <Logo />
        </Arriba>
        <div aria-hidden="true" className="absolute top-[290px] left-1/2 size-0">
          {PIEZAS.map((estilo, i) => (
            <span key={i} className="pieza absolute" style={estilo} />
          ))}
        </div>
        <div role="status" className="absolute inset-x-0 top-[146px] flex flex-col items-center text-center">
          <p className="sube m-0 -rotate-4 bg-[#0A0A0A] px-[18px] pt-[9px] pb-[11px] font-display text-[36px] leading-none text-white">
            ¡Te tocó!
          </p>
          <p className="rugido m-0 mt-5 font-display text-[158px] leading-[.92] tracking-[-6px]">{porcentaje}%</p>
          <p className="sube m-0 mt-3.5 font-display leading-none" style={{ fontSize: tamano(enMarca, 50, 350) }}>
            {enMarca}
          </p>
          {condicion && <p className="sube m-0 mt-2 text-lg font-bold">{condicion}</p>}
        </div>
        <Serrania top={520} alto={430} atras="#2B2B2B" />
        <div className="absolute inset-x-6 top-[652px] flex flex-col gap-3 text-center">
          <p className="m-0 text-lg leading-[1.35]">
            Esto sí está bueno. Sirve hasta el <strong>{vence}</strong>
          </p>
          <button type="button" onClick={() => router.replace(`/d/${id}`)} className="boton toque bg-[#E4202B] text-white">
            Listo, es mío
          </button>
        </div>
      </Pantalla>
    );
  }

  const espera = fase === "espera";
  return (
    <Pantalla>
      <Arriba>
        <Logo />
      </Arriba>
      <Serrania top={590} alto={430} atras="#2B2B2B" frente="#1C1C1C" />
      <div className="absolute inset-x-6 top-[98px] flex flex-col gap-2 text-center">
        <h1 className="m-0 font-display text-[32px] leading-[1.02] font-normal text-balance">
          {espera ? "¿A qué marca le pegas?" : "Aguanta, aguanta…"}
        </h1>
        <p className="m-0 text-[17px] text-[#E6E6E6]">
          {espera ? "El jaguar ya escogió. Falta que tú gires." : "Ya casi frena."}
        </p>
      </div>
      <div className="absolute inset-x-4 top-[214px] h-80 rounded-[28px] bg-[#E4202B] px-3.5 py-[34px]">
        <div className="absolute inset-x-6 top-3"><Bombillos /></div>
        <div className="absolute inset-x-6 bottom-3"><Bombillos /></div>
        <div aria-hidden="true" className="relative h-[252px] overflow-hidden rounded-[14px] bg-[#1C1C1C]">
          <Rollo filas={filas} estilo={rollo} color="#8A8A8A" />
          <div className="absolute inset-x-0 top-[84px] h-[84px] overflow-hidden bg-[#FF7A1A]">
            <div className="absolute inset-x-0 top-[-84px]">
              <Rollo filas={filas} estilo={rollo} color="#0A0A0A" />
            </div>
          </div>
        </div>
        <svg aria-hidden="true" width="24" height="36" viewBox="0 0 24 36" className="absolute top-[142px] left-[-2px]"><path d="M0 0L24 18L0 36Z" fill="#fff" /></svg>
        <svg aria-hidden="true" width="24" height="36" viewBox="0 0 24 36" className="absolute top-[142px] right-[-2px]"><path d="M24 0L0 18L24 36Z" fill="#fff" /></svg>
      </div>
      <p className="sr-only" role="status">{espera ? "" : "Girando la ruleta de marcas"}</p>
      {espera && (
        <div className="absolute inset-x-6 top-[706px] flex flex-col gap-1.5">
          <button type="button" onClick={girar} className="boton toque late h-[68px] bg-[#E4202B] text-[30px] text-white">
            Girar
          </button>
          <button type="button" onClick={ganar} className="enlace border-0 bg-transparent text-[15px] text-white">
            Sin tanta vuelta, muéstramelo
          </button>
        </div>
      )}
    </Pantalla>
  );
}

function Rollo({ filas, estilo, color }: { filas: string[]; estilo: React.CSSProperties; color: string }) {
  return (
    <div style={estilo}>
      {filas.map((m, i) => (
        <div
          key={i}
          className="flex h-[84px] items-center justify-center font-display whitespace-nowrap"
          style={{ color, fontSize: tamano(m, 33, 320) }}
        >
          {m}
        </div>
      ))}
    </div>
  );
}
