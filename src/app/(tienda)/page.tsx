import { FormularioCedula } from "@/components/FormularioCedula";

export default function Inicio() {
  return (
    <>
      <h1 className="text-2xl font-bold">Tu descuento sorpresa</h1>
      <p className="mt-1 mb-6 text-sm text-zinc-600">Escribe tu cédula y descubre qué te tocó.</p>
      <FormularioCedula />
    </>
  );
}
