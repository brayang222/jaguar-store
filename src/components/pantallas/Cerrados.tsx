import Link from "next/link";
import { Instagram, Logo } from "@/components/jaguar/Marca";
import { Arriba, Pantalla } from "@/components/jaguar/Pantalla";
import { Serrania } from "@/components/jaguar/Serrania";
import { tamano } from "@/lib/formato";

type Base = { marca: string; porcentaje: number };

export function Usado({ marca, porcentaje, canjeado }: Base & { canjeado: string }) {
  const enMarca = `en ${marca}`;
  return (
    <Pantalla>
      <div aria-hidden="true" className="absolute top-0 left-0 h-[560px] w-full bg-[#3A3A3A]" />
      <Arriba>
        <Logo />
      </Arriba>
      <div className="absolute inset-x-0 top-[130px] text-center text-[#8A8A8A]">
        <p className="m-0 font-display text-[150px] leading-[.92] tracking-[-6px]">{porcentaje}%</p>
        <p className="m-0 mt-1 font-display leading-[1.05]" style={{ fontSize: tamano(enMarca, 46, 350) }}>
          {enMarca}
        </p>
      </div>
      <div className="absolute inset-x-0 top-[176px] flex justify-center">
        <p className="sello m-0 -rotate-9 rounded-lg bg-[#E4202B] px-6 pt-3 pb-4 font-display text-[58px] leading-none text-white shadow-[inset_0_0_0_4px_#E4202B,inset_0_0_0_7px_#fff]">
          Usado
        </p>
      </div>
      <Serrania top={422} alto={530} atras="#2B2B2B" />
      <div className="absolute inset-x-6 top-[572px] flex flex-col gap-3 text-center">
        <h1 className="m-0 font-display text-[33px] leading-[1.02] font-normal text-balance">Este ya lo estrenaste</h1>
        <p className="m-0 text-lg leading-[1.35]">
          <strong>Canjeado el {canjeado}</strong>
        </p>
        <p className="m-0 text-[17px] leading-[1.35] text-[#D0D0D0]">
          Gracias por comprar en Jaguar. Vuelve pronto, que aquí siempre hay con qué.
        </p>
      </div>
      <Instagram />
    </Pantalla>
  );
}

// Estrellas del cielo nocturno (del diseño).
const ESTRELLAS = [[17,101,1.2],[94,111,1.8],[136,108,1.2],[193,125,2.4],[283,129,1.2],[322,143,2.4],[17,142,1.2],[93,144,1.8],[134,148,2.4],[214,163,1.8],[256,167,1.8],[320,180,1.2],[29,186,2.4],[75,199,1.2],[129,197,1.8],[193,199,2.4],[272,213,1.2],[336,220,2.4],[20,227,2.4],[65,238,1.8],[139,241,1.8],[195,244,1.2],[251,254,1.2],[305,254,1.8],[14,268,2.4],[72,282,2.4],[126,278,2.4],[183,283,1.8],[267,294,2.4],[319,309,1.8],[365,313,1.8],[74,319,2.4]];

export function Vencido({ marca, porcentaje, vence }: Base & { vence: string }) {
  return (
    <Pantalla>
      <svg viewBox="0 0 390 460" aria-hidden="true" className="absolute top-0 left-1/2 h-[460px] w-[390px] -translate-x-1/2">
        {ESTRELLAS.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" />
        ))}
        <circle cx="276" cy="218" r="62" fill="#D9D9D9" />
        <circle cx="254" cy="204" r="55" fill="#0A0A0A" />
      </svg>
      <Arriba>
        <Logo />
      </Arriba>
      <Serrania top={345} alto={630} atras="#121212" frente="#1C1C1C" />
      <div className="absolute inset-x-6 top-[494px] flex flex-col gap-3 text-center">
        <h1 className="m-0 font-display text-[40px] leading-none font-normal text-balance">Te cogió la noche</h1>
        <p className="m-0 text-lg leading-[1.35]">
          Tu {porcentaje}% en {marca} <strong>venció el {vence}</strong>
        </p>
        <p className="m-0 text-[17px] leading-[1.35] text-[#D0D0D0]">Este se acabó, pero otro puede tocarte mejor.</p>
        <div className="mt-2">
          <Link href="/qr" className="boton toque bg-[#E4202B] text-white">
            Probar otra vez
          </Link>
        </div>
      </div>
      <Instagram />
    </Pantalla>
  );
}

export function Bloqueado({ marca, porcentaje }: Base) {
  return (
    <Pantalla>
      <div aria-hidden="true" className="absolute top-0 left-0 h-[520px] w-full bg-[#FF7A1A]" />
      <Arriba>
        <Logo color="#0A0A0A" />
      </Arriba>
      <svg viewBox="0 0 120 150" width="150" height="188" role="img" aria-label="Candado cerrado" className="absolute top-[124px] left-[calc(50%-75px)]">
        <path d="M30 66V42a30 30 0 0 1 60 0v24" fill="none" stroke="#0A0A0A" strokeWidth="15" />
        <rect x="6" y="62" width="108" height="82" rx="14" fill="#0A0A0A" />
        <circle cx="60" cy="96" r="11" fill="#FF7A1A" />
        <path d="M54 98h12l5 26H49Z" fill="#FF7A1A" />
      </svg>
      <Serrania top={340} alto={650} atras="#5A3413" />
      <div className="absolute inset-x-6 top-[492px] flex flex-col gap-3 text-center">
        <h1 className="m-0 font-display text-[46px] leading-none font-normal">Quieto ahí</h1>
        <p className="m-0 text-[21px] leading-[1.3] font-bold">El canje está bloqueado.</p>
        <p className="m-0 text-lg leading-[1.4] text-[#E6E6E6]">
          Hubo varios intentos con la clave equivocada. Pídele ayuda al encargado de la tienda.
        </p>
        <p className="m-0 mt-2.5 self-center rounded-xl bg-[#262626] px-[18px] py-[11px] text-[17px]">
          Tu descuento:{" "}
          <strong>
            {porcentaje}% en {marca}
          </strong>
        </p>
      </div>
      <Instagram />
    </Pantalla>
  );
}
