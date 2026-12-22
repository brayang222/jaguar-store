// Silueta de la Serranía de San Lucas con manchas de jaguar (del diseño).
const MANCHAS =
  "M13 23C9 16 12 9 20 8L23 13C18 14 17 18 18 21ZM27 7C35 5 41 10 41 17L35 18C35 14 32 12 28 13ZM42 22C42 30 35 34 28 33L29 28C33 28 36 25 37 21ZM23 33C18 33 14 30 13 27L19 25C20 27 22 28 24 28ZM24 18L30 17L31 22L26 24ZM60 50C57 42 63 36 70 37L70 42C66 42 64 45 65 48ZM75 36C83 37 87 43 85 50L79 49C80 45 78 42 74 42ZM84 55C81 62 73 64 67 62L69 57C73 58 77 57 79 53ZM64 60L59 54L64 52L67 56ZM16 58C16 52 21 49 26 51L25 56C22 55 21 57 21 60ZM31 52C37 54 38 61 34 66L30 62C32 60 31 58 29 57ZM30 69C25 71 19 69 17 64L22 63C23 66 26 66 28 65ZM66 14L74 11L76 16L69 20ZM50 70L55 68L56 73Z";
const ATRAS = "M0 64C40 40 70 54 110 48C160 42 190 60 226 54C262 48 286 30 318 34C350 38 370 24 390 20V200H0Z";
const FRENTE =
  "M0 100C24 90 40 78 58 68C84 54 92 24 116 14C122 11 124 4 130 4C136 4 138 11 144 14C170 26 178 58 206 70C232 80 250 90 276 86C306 82 322 62 346 58C364 55 378 62 390 66";

export function Serrania({
  top,
  alto,
  atras,
  frente = "#0A0A0A",
}: {
  top: number;
  alto: number;
  atras: string;
  frente?: string;
}) {
  const id = `manchas-${alto}-${top}`;
  return (
    <svg
      viewBox={`0 0 390 ${alto}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute left-0 block w-full"
      style={{ top, height: alto }}
    >
      <defs>
        <pattern id={id} width="96" height="76" patternUnits="userSpaceOnUse" fill="#171717">
          <path d={MANCHAS} />
        </pattern>
      </defs>
      <path d={ATRAS} fill={atras} />
      <path d={`${FRENTE}V${alto}H0Z`} fill={frente} />
      <path d={`${FRENTE}V${alto}H0Z`} fill={`url(#${id})`} />
    </svg>
  );
}
