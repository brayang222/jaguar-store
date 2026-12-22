import { FormularioCedula } from "@/components/FormularioCedula";
import { Instagram, Logo, Rayos } from "@/components/jaguar/Marca";
import { Arriba, Pantalla } from "@/components/jaguar/Pantalla";
import { Serrania } from "@/components/jaguar/Serrania";

export default function Inicio() {
  return (
    <Pantalla>
      <div aria-hidden="true" className="absolute top-0 left-0 h-[330px] w-full overflow-hidden bg-[#E4202B]">
        <Rayos color="#CC1720" left={-298} top={-354} />
        <div className="sol absolute top-32 left-[calc(50%-11px)] size-39 rounded-full bg-[#FF7A1A]" />
      </div>
      <Arriba>
        <Logo ancho={72} />
      </Arriba>
      <Serrania top={158} alto={730} atras="#2B2B2B" />
      <div className="absolute inset-x-6 top-[314px] flex flex-col gap-2.5 text-center">
        <h1 className="m-0 font-display text-[39px] leading-[1.1] font-normal text-balance">¿Qué te tocó hoy?</h1>
        <p className="m-0 text-[17px] leading-[1.35] text-[#E6E6E6]">
          Pon tu cédula y mira tu descuento. Tranqui, que esto no es el banco.
        </p>
      </div>
      <FormularioCedula />
      <Instagram />
    </Pantalla>
  );
}
