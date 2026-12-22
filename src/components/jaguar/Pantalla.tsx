/** Lienzo de una pantalla: diseñado a 390×844, crece hasta 430 de ancho y al alto del celular. */
export function Pantalla({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative mx-auto min-h-[max(844px,100dvh)] w-full max-w-[430px] overflow-hidden bg-[#0A0A0A] ${className}`}
    >
      {children}
    </div>
  );
}

export function Arriba({ children, top = 20 }: { children: React.ReactNode; top?: number }) {
  return (
    <div className="absolute inset-x-0 flex justify-center" style={{ top }}>
      {children}
    </div>
  );
}
