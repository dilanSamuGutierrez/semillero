import Image from "next/image";
import { Check } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { checklist, cifras } from "@/datos/negocio";
import { Boton, Chip, iconos } from "@/components/base/Piezas";
import { Contador, Dibujar, Subir, TituloRelleno } from "@/components/base/Movimiento";
import { Garabato } from "@/components/base/Doodles";

export function Onda({ color = "fill-fondo" }: { color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className={`block h-[22px] w-full md:h-[34px] ${color}`}>
      <path d="M0 40V22C40 22 40 6 80 6s40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16 40-16 80-16 40 16 80 16v18Z" />
    </svg>
  );
}

const tonosCifra = ["bg-salvia text-trazo-salvia", "bg-maiz text-trazo-maiz"];

export default function Aula() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-[clamp(80px,9vw,130px)] md:px-10">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Subir className="relative mx-auto w-full max-w-[600px] py-6">
          <div aria-hidden className="absolute inset-x-[4%] inset-y-[6%] rotate-[7deg] rounded-[44px] bg-salvia" />
          <div className="relative -rotate-[5deg] rounded-[44px] bg-papel p-4 shadow-[0_40px_70px_-45px_rgb(40_30_20/.5)] md:p-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
              <Image src={imagenes.aulaBloques.src} alt={imagenes.aulaBloques.alt} fill sizes="(min-width:1024px) 560px, 90vw" className="object-cover" />
            </div>
          </div>
        </Subir>
        <div>
          <Chip tono="salvia">Así es el aula</Chip>
          <TituloRelleno className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
            Lo que hace distinto un día en Semillero
          </TituloRelleno>
          <Subir>
            <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.7] text-suave">
              Salones pequeños, materiales naturales y un ritmo que respeta la siesta, el juego y las preguntas. Aquí nadie corre para cumplir un horario.
            </p>
            <Boton href="#actividades" texto="Ver actividades" className="mt-8" />
          </Subir>
        </div>
      </div>

      <div className="mt-[clamp(56px,7vw,96px)] grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-[1fr_1fr_2.1fr]">
        {cifras.map((c, i) => {
          const Icono = iconos[c.icono];
          return (
            <Subir key={c.texto} retraso={i * 0.1} className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-papel px-4 py-8 text-center md:px-6 md:py-10">
              <span className={`grid size-12 place-items-center rounded-full ${tonosCifra[i]}`}>
                <Icono size={22} strokeWidth={1.7} aria-hidden />
              </span>
              <b className="titulo text-[clamp(52px,5vw,72px)] font-medium leading-none tracking-[-.05em]">
                <Contador valor={c.valor} sufijo={c.sufijo} />
              </b>
              <span className="text-[15px] text-tinta/75 md:text-[17px]">{c.texto}</span>
            </Subir>
          );
        })}
        <Subir retraso={0.2} className="col-span-2 grid gap-6 rounded-[28px] bg-papel p-5 lg:col-span-1 sm:grid-cols-[minmax(0,240px)_1fr] sm:items-center md:p-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] sm:aspect-[9/11]">
            <Image src={imagenes.checklistNino.src} alt={imagenes.checklistNino.alt} fill sizes="260px" className="object-cover" />
          </div>
          <div className="pb-2 sm:pr-4">
            <h3 className="text-[24px] font-medium leading-tight tracking-[-.03em]">Pensado para que cada día cuente</h3>
            <Dibujar className="mt-1 w-[110px] text-trazo-mandarina">
              <Garabato className="w-full" />
            </Dibujar>
            <ul className="mt-4 grid gap-3.5">
              {checklist.map((c) => (
                <li key={c} className="flex items-center gap-3 text-[16px] text-tinta/80">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-acento text-papel">
                    <Check size={14} strokeWidth={3} aria-hidden />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Subir>
      </div>
    </div>
  );
}
