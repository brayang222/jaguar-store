import Link from "next/link";
import { Instagram, Logo } from "@/components/jaguar/Marca";
import { Arriba, Pantalla } from "@/components/jaguar/Pantalla";
import { Serrania } from "@/components/jaguar/Serrania";

export default function NoEncontrado() {
  return (
    <Pantalla>
      <div aria-hidden="true" className="absolute top-0 left-0 h-[530px] w-full bg-[#9A9A9A]" />
      <svg viewBox="0 0 390 560" preserveAspectRatio="none" aria-hidden="true" className="absolute top-0 left-0 h-[560px] w-full">
        <path transform="translate(-40 214) scale(1.3 1)" d="M0 64C40 40 70 54 110 48C160 42 190 60 226 54C262 48 286 30 318 34C350 38 370 24 390 20V400H0Z" fill="#777777" />
        <path transform="translate(410 262) scale(-1.1 1)" d="M0 100C24 90 40 78 58 68C84 54 92 24 116 14C122 11 124 4 130 4C136 4 138 11 144 14C170 26 178 58 206 70C232 80 250 90 276 86C306 82 322 62 346 58C364 55 378 62 390 66V400H0Z" fill="#5C5C5C" />
      </svg>
      <Arriba>
        <Logo color="#0A0A0A" />
      </Arriba>
      <p className="absolute inset-x-0 top-[98px] m-0 text-center font-display text-[128px] leading-none tracking-[-4px] text-[#0A0A0A]">
        404
      </p>
      <Serrania top={352} alto={590} atras="#3A3A3A" />
      <div className="absolute inset-x-6 top-[500px] flex flex-col gap-3 text-center">
        <h1 className="m-0 font-display text-[42px] leading-none font-normal text-balance">Por aquí no es</h1>
        <p className="m-0 text-lg leading-[1.35] text-[#E6E6E6]">
          Esta página no la encontró ni el jaguar. Vuelve al inicio o escanea otra vez el QR de la tienda.
        </p>
        <div className="mt-2">
          <Link href="/" className="boton toque bg-[#E4202B] text-white">
            Volver al inicio
          </Link>
        </div>
      </div>
      <Instagram />
    </Pantalla>
  );
}
