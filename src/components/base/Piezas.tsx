import {
  ArrowUpRight, Bike, BookHeart, BookOpen, Brush, HeartHandshake, Leaf, Music, Palette, Puzzle,
  Shapes, Smile, Sprout, Sun, TreePine, Users, Utensils, type LucideIcon,
} from "lucide-react";

export const iconos: Record<string, LucideIcon> = {
  Bike, BookHeart, BookOpen, Brush, HeartHandshake, Leaf, Music, Palette, Puzzle, Shapes, Smile, Sprout, Sun, TreePine, Users, Utensils,
};

export type Tono = "mandarina" | "salvia" | "cielo" | "maiz";

// fondo pastel + color de trazo legible para cada tono
export const tonos: Record<Tono, { fondo: string; suave: string; trazo: string }> = {
  mandarina: { fondo: "bg-mandarina", suave: "bg-mandarina/60", trazo: "text-trazo-mandarina" },
  salvia: { fondo: "bg-salvia", suave: "bg-salvia/60", trazo: "text-trazo-salvia" },
  cielo: { fondo: "bg-cielo", suave: "bg-cielo/60", trazo: "text-trazo-cielo" },
  maiz: { fondo: "bg-maiz", suave: "bg-maiz/70", trazo: "text-trazo-maiz" },
};

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`titulo inline-flex items-center gap-2 text-[26px] font-semibold tracking-[-.04em] ${claro ? "text-papel" : "text-tinta"}`}>
      <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
        <circle cx="20" cy="27" r="9" fill="#ec8a4f" />
        <path d="M20 22c0-9 6-15 15-15 0 9-6 15-15 15Z" fill="#3f8a5d" />
        <path d="M20 24c0-7-5-11-12-11 0 7 5 11 12 11Z" fill="#9cc98b" />
        <circle cx="31" cy="30" r="3.2" fill="#3d78b5" />
      </svg>
      semillero
    </span>
  );
}

// Texto que rueda al hover (se activa con group en el padre)
export function TextoRoll({ texto }: { texto: string }) {
  return (
    <span className="inline-grid h-[1.25em] overflow-hidden leading-[1.25]">
      <span className="[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:-translate-y-full">{texto}</span>
      <span aria-hidden className="[grid-area:1/1] translate-y-full transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-y-0">
        {texto}
      </span>
    </span>
  );
}

const variantes = {
  acento: "bg-acento text-papel hover:bg-acento-claro",
  blanco: "bg-papel text-tinta shadow-[0_8px_24px_-14px_rgb(0_0_0/.35)]",
  contorno: "border border-tinta/80 text-tinta hover:bg-tinta hover:text-papel",
};

export function Boton({
  href, texto, variante = "acento", externo = false, className, onClick,
}: { href: string; texto: string; variante?: keyof typeof variantes; externo?: boolean; className?: string; onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] py-[13px] text-[15px] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento ${variantes[variante]} ${className ?? ""}`}
    >
      <TextoRoll texto={texto} />
      <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden />
    </a>
  );
}

export function Chip({ tono = "salvia", children }: { tono?: Tono; children: React.ReactNode }) {
  return (
    <span className={`inline-flex w-max items-center rounded-full px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[.1em] text-tinta/80 ${tonos[tono].fondo}`}>
      {children}
    </span>
  );
}

export function CirculoIcono({ icono, tono, grande = false }: { icono: string; tono: Tono; grande?: boolean }) {
  const Icono = iconos[icono];
  return (
    <span className={`grid shrink-0 place-items-center rounded-full ${tonos[tono].fondo} ${tonos[tono].trazo} ${grande ? "size-[72px]" : "size-14"}`}>
      <Icono size={grande ? 30 : 24} strokeWidth={1.6} aria-hidden />
    </span>
  );
}
