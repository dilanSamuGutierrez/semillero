// Doodles propios de Semillero, en trazo. Los paths con data-trazo se dibujan con <Dibujar>.
type Props = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Sol({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...base}>
      <path data-trazo d="M60 38a22 22 0 1 1 0 44a22 22 0 1 1 0-44" />
      <path data-trazo d="M52 58c2 3 6 3 8 0M66 58c2 3 6 3 8 0M54 68c4 5 12 5 16 0" />
      <path data-trazo d="M60 8v14M60 98v14M8 60h14M98 60h14M23 23l10 10M87 87l10 10M23 97l10-10M87 33l10-10" />
    </svg>
  );
}

export function Brote({ className }: Props) {
  return (
    <svg viewBox="0 0 120 140" className={className} {...base}>
      <path data-trazo d="M60 132V64" />
      <path data-trazo d="M60 70C60 38 82 20 110 20c0 32-22 50-50 50Z" />
      <path data-trazo d="M60 88C60 62 42 48 14 48c0 26 18 40 46 40Z" />
      <path data-trazo d="M36 132h48" />
    </svg>
  );
}

export function Lapiz({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...base}>
      <path data-trazo d="M24 96l8-26 54-54 18 18-54 54-26 8Z" />
      <path data-trazo d="M76 26l18 18M32 70l18 18" />
      <path data-trazo d="M14 112c18-6 30 4 46-4" />
    </svg>
  );
}

export function Regadera({ className }: Props) {
  return (
    <svg viewBox="0 0 140 120" className={className} {...base}>
      <path data-trazo d="M30 50h56v50a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z" />
      <path data-trazo d="M86 62l34-24M114 30l12 14" />
      <path data-trazo d="M30 62c-18 0-22 26-6 32" />
      <path data-trazo d="M124 52l4 10M130 46l8 6M118 58l2 10" />
    </svg>
  );
}

export function Nota({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...base}>
      <path data-trazo d="M44 90V26l52-12v62" />
      <path data-trazo d="M44 90a12 10 0 1 1-24 0a12 10 0 1 1 24 0M96 76a12 10 0 1 1-24 0a12 10 0 1 1 24 0" />
      <path data-trazo d="M44 40l52-12" />
    </svg>
  );
}

export function Libro({ className }: Props) {
  return (
    <svg viewBox="0 0 140 110" className={className} {...base}>
      <path data-trazo d="M70 26c-14-12-36-14-56-10v76c20-4 42-2 56 10 14-12 36-14 56-10V16c-20-4-42-2-56 10Z" />
      <path data-trazo d="M70 26v76" />
      <path data-trazo d="M28 36c10-2 20-1 30 3M28 52c10-2 20-1 30 3M84 39c10-4 20-5 30-3" />
    </svg>
  );
}

export function FlechaPunteada({ className }: Props) {
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeDasharray="2 10">
      <path d="M8 100C40 30 120 10 160 50s40 50 0 50-30-60 50-80" />
    </svg>
  );
}

export function Garabato({ className }: Props) {
  return (
    <svg viewBox="0 0 160 60" className={className} {...base}>
      <path data-trazo d="M6 40c14-30 26 18 40-6s24 22 40-2 26 20 40-4 18 14 28 4" />
    </svg>
  );
}

export function Estrella({ className }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} {...base}>
      <path data-trazo d="M40 8c3 18 10 27 32 32-22 5-29 14-32 32-3-18-10-27-32-32 22-5 29-14 32-32Z" />
    </svg>
  );
}

export const doodlesActividad = { regadera: Regadera, lapiz: Lapiz, nota: Nota, libro: Libro };
