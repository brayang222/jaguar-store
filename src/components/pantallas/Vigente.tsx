"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { canjear, type EstadoCanje } from "@/actions/descuento";
import { Logo, Rayos } from "@/components/jaguar/Marca";
import { Arriba, Pantalla } from "@/components/jaguar/Pantalla";
import { Serrania } from "@/components/jaguar/Serrania";
import { tamano } from "@/lib/formato";

type Props = {
  id: string;
  marca: string;
  porcentaje: number;
  condicion: string | null;
  vence: string;
  venceEn: string;
  /** Días completos que ya pasaron (0 a 6). */
  pasados: number;
};

// Posiciones de los 7 días sobre la serranía (el sol marca el día actual).
const DIAS = [[34, 426], [81, 403], [128, 392], [174, 390], [219, 400], [264, 421], [308, 452]] as const;
const dos = (v: number) => String(v).padStart(2, "0");

function useRestante(venceEn: string) {
  const fin = new Date(venceEn).getTime();
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const i = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  return Math.max(0, Math.floor((fin - ahora) / 1000));
}

export function Vigente(props: Props) {
  const [modo, setModo] = useState<"ver" | "canje">("ver");
  return modo === "canje" ? <Canje {...props} volver={() => setModo("ver")} /> : <Ver {...props} canjear={() => setModo("canje")} />;
}

function Ver({ marca, porcentaje, condicion, vence, venceEn, pasados, canjear }: Props & { canjear: () => void }) {
  const router = useRouter();
  const q = useRestante(venceEn);
  useEffect(() => {
    if (q === 0) router.refresh(); // venció mientras miraba
  }, [q, router]);
  const d = Math.floor(q / 86400);
  const enMarca = `en ${marca}`;
  const cuenta = [
    [String(d), "días"],
    [dos(Math.floor((q % 86400) / 3600)), "horas"],
    [dos(Math.floor((q % 3600) / 60)), "min"],
    [dos(q % 60), "seg"],
  ];

  return (
    <Pantalla>
      <div aria-hidden="true" className="absolute top-0 left-0 h-[640px] w-full overflow-hidden bg-[#4FB3FF]">
        <Rayos color="#62BCFF" left={-432} top={-168} />
      </div>
      <Arriba>
        <Logo color="#0A0A0A" />
      </Arriba>
      <div className="absolute inset-x-0 top-[92px] flex flex-col items-center text-center text-[#0A0A0A]">
        <p className="m-0 rounded-full bg-[#0A0A0A] px-[18px] pt-[7px] pb-2 text-[17px] font-bold text-white">Vigente</p>
        <h1 className="m-0 mt-3 flex flex-col font-normal">
          <span className="font-display text-[150px] leading-[.92] tracking-[-6px]">{porcentaje}%</span>
          <span className="mt-1 font-display leading-[1.05]" style={{ fontSize: tamano(enMarca, 46, 350) }}>
            {enMarca}
          </span>
        </h1>
        {condicion && <p className="m-0 mt-1 text-lg font-bold">{condicion}</p>}
      </div>
      <svg
        viewBox="0 0 390 640"
        preserveAspectRatio="none"
        className="absolute top-0 left-1/2 h-[640px] w-[390px] -translate-x-1/2"
        role="img"
        aria-label={`Van ${pasados} de 7 días: el sol baja hacia la serranía`}
      >
        {DIAS.map(([x, y], i) =>
          i < pasados ? (
            <circle key={i} cx={x} cy={y} r="6" fill="none" stroke="#0A0A0A" strokeWidth="2" />
          ) : i > pasados ? (
            <circle key={i} cx={x} cy={y} r="6" fill="#0A0A0A" />
          ) : null,
        )}
        <circle cx={DIAS[pasados][0]} cy={DIAS[pasados][1]} r="27" fill="#FF7A1A" />
        <text
          x={DIAS[pasados][0]}
          y={DIAS[pasados][1] + 9}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="25"
          fill="#0A0A0A"
          suppressHydrationWarning
        >
          {d}
        </text>
      </svg>
      <Serrania top={446} alto={430} atras="#2F5F85" />
      <div className="absolute inset-x-6 top-[560px] flex flex-col gap-3.5">
        <div role="timer" aria-label="Tiempo que queda" className="flex gap-2">
          {cuenta.map(([valor, etiqueta]) => (
            <div key={etiqueta} className="flex-1 rounded-[14px] bg-[#1C1C1C] pt-2.5 pb-[9px] text-center">
              <div className="font-display text-[32px] leading-none" suppressHydrationWarning>
                {valor}
              </div>
              <div className="mt-[3px] text-sm text-[#C8C8C8]">{etiqueta}</div>
            </div>
          ))}
        </div>
        <p className="m-0 text-center text-[15px] leading-[1.35] text-[#D0D0D0]">
          Válido hasta el <strong className="text-white">{vence}</strong> Solo en la tienda de Santa Rosa. No acumulable
          con otras promociones.
        </p>
        <button type="button" onClick={canjear} className="boton toque bg-[#E4202B] text-white">
          Canjear en caja
        </button>
        <p className="m-0 text-center text-[15px] font-bold">Este botón lo toca el vendedor, no tú.</p>
      </div>
    </Pantalla>
  );
}

function Canje({ id, marca, porcentaje, condicion, volver }: Props & { volver: () => void }) {
  const router = useRouter();
  const [estado, enviar, enviando] = useActionState<EstadoCanje, FormData>(canjear, {});
  const [vacio, setVacio] = useState(false);
  const [escribiendo, setEscribiendo] = useState(false);

  useEffect(() => {
    if (estado.cerrado) router.refresh(); // bloqueado, vencido o ya usado: el servidor decide la pantalla
  }, [estado, router]);

  if (estado.canjeado) {
    return (
      <Pantalla className="bg-white! text-[#0A0A0A]">
        <Arriba>
          <Logo color="#0A0A0A" />
        </Arriba>
        <svg className="sello absolute top-[122px] left-[calc(50%-95px)]" viewBox="0 0 160 160" width="190" height="190" aria-hidden="true">
          <circle cx="80" cy="80" r="78" fill="#0A0A0A" />
          <path d="M44 82L70 108L118 56" fill="none" stroke="#fff" strokeWidth="17" />
        </svg>
        <div role="status" className="absolute inset-x-0 top-[350px] flex flex-col items-center text-center">
          <h1 className="m-0 -rotate-4 bg-[#E4202B] px-[18px] pt-[13px] pb-[17px] font-display text-[50px] leading-none font-normal text-white">
            Canjeado
          </h1>
          <p className="m-0 mt-[34px] font-display leading-[1.05]" style={{ fontSize: tamano(`${porcentaje}% en ${marca}`, 34, 350) }}>
            {porcentaje}% en {marca}
          </p>
          <p className="m-0 mt-2.5 text-xl font-bold">{estado.canjeado}</p>
          <p className="mx-6 mt-2.5 mb-0 text-lg leading-[1.35]">Aplica el descuento en la caja. Este QR ya no sirve otra vez.</p>
        </div>
        <div className="absolute inset-x-6 bottom-9">
          <button type="button" onClick={() => router.refresh()} className="boton toque h-[68px] bg-[#0A0A0A] text-2xl text-white">
            Listo
          </button>
        </div>
      </Pantalla>
    );
  }

  const aviso = vacio
    ? "Escribe la clave de la tienda."
    : escribiendo || !estado.error
      ? ""
      : `${estado.error} ${estado.quedan === 1 ? "Te queda 1 intento." : `Te quedan ${estado.quedan} intentos.`}`;
  const enMarca = `en ${marca}`;
  const pasos = [
    <>Revisa que el producto sea <strong>{marca}</strong>{condicion ? ` (${condicion.toLowerCase()})` : ""}.</>,
    <>Cobra con el <strong>{porcentaje}%</strong> de descuento.</>,
    <>Escribe la clave de la tienda y confirma.</>,
  ];

  return (
    <Pantalla>
      <div className="absolute inset-x-0 top-0 h-[250px] bg-[#4FB3FF] text-[#0A0A0A]">
        <div className="absolute inset-x-6 top-6 flex items-center justify-between">
          <Logo ancho={46} color="#0A0A0A" />
          <span className="rounded-full bg-[#0A0A0A] px-4 pt-[7px] pb-2 text-base font-bold text-white">Vigente</span>
        </div>
        <p className="absolute inset-x-6 top-[92px] m-0 font-display text-[92px] leading-none tracking-[-4px]">{porcentaje}%</p>
        <p className="absolute top-[190px] left-6 m-0 font-display leading-none" style={{ fontSize: tamano(enMarca, 36, 340) }}>
          {enMarca}
        </p>
      </div>
      <div className="absolute inset-x-6 top-[272px] flex flex-col gap-3.5 pb-6">
        <h1 className="m-0 font-display text-[25px] leading-[1.05] font-normal">Solo para el vendedor</h1>
        <ol className="m-0 flex list-none flex-col gap-2 p-0 text-[17px] leading-[1.25]">
          {pasos.map((paso, i) => (
            <li key={i} className="flex items-center gap-3">
              <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-full bg-[#2B2B2B] font-display text-lg">
                {i + 1}
              </span>
              <span>{paso}</span>
            </li>
          ))}
        </ol>
      <form
        action={enviar}
        onSubmit={(e) => {
          const clave = new FormData(e.currentTarget).get("clave");
          if (!clave) {
            e.preventDefault();
            setVacio(true);
          } else setEscribiendo(false);
        }}
        className="mt-2 flex flex-col gap-2.5"
      >
        <input type="hidden" name="id" value={id} />
        <label htmlFor="clave" className="text-base font-bold">
          Clave de la tienda
        </label>
        <input
          id="clave"
          name="clave"
          type="password"
          autoComplete="off"
          aria-describedby="aviso-clave"
          onChange={() => {
            setVacio(false);
            setEscribiendo(true);
          }}
          className="h-16 w-full rounded-2xl bg-white px-4 text-center text-[28px] font-bold tracking-[6px] text-[#0A0A0A]"
          style={{ border: `4px solid ${aviso ? "#FF7A1A" : "#FFFFFF"}` }}
        />
        <p id="aviso-clave" role="alert" className="m-0 min-h-11 text-[17px] leading-[1.3] font-bold text-[#FF7A1A]">
          {aviso}
        </p>
        <button disabled={enviando} className="boton toque h-[68px] bg-[#4FB3FF] text-[22px] text-[#0A0A0A] disabled:opacity-60">
          {enviando ? "Confirmando…" : "Confirmar canje"}
        </button>
        <p className="m-0 text-center text-[15px] leading-[1.35] text-[#D0D0D0]">
          Al confirmar, el descuento queda usado y no se puede deshacer.
        </p>
        <button type="button" onClick={volver} className="enlace self-center border-0 bg-transparent text-base text-white">
          Volver sin canjear
        </button>
      </form>
      </div>
    </Pantalla>
  );
}
