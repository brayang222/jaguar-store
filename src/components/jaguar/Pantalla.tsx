/** Lienzo de una pantalla: diseñado a 390×844. En celulares más bajos se escala para caber (ver .lienzo). */
export function Pantalla({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="lienzo mx-auto w-full overflow-hidden">
      <div className={`lienzo-interior relative overflow-hidden bg-[#0A0A0A] ${className}`}>{children}</div>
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
