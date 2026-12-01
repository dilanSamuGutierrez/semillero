import { ArrowUpRight } from "lucide-react";
import { pilares } from "@/datos/negocio";
import { Chip, iconos, tonos } from "@/components/base/Piezas";
import { Subir, TituloRelleno } from "@/components/base/Movimiento";

export default function Pilares() {
  return (
    <section aria-labelledby="titulo-pilares" className="relative mx-auto max-w-[1320px] px-5 pb-[clamp(90px,10vw,150px)] md:px-10">
      <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
        <Chip tono="mandarina">Lo que cultivamos</Chip>
        <TituloRelleno id="titulo-pilares" className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Cuatro raíces para crecer seguros, curiosos y felices
        </TituloRelleno>
      </div>

      <Subir grupo className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
        {pilares.map((p, i) => {
          const Icono = iconos[p.icono];
          return (
            <article
              key={p.titulo}
              className={`group relative isolate flex min-h-[300px] flex-col sm:min-h-[360px] overflow-hidden rounded-[28px] p-8 ${tonos[p.tono].fondo} ${i % 2 === 1 ? "lg:-mt-6 lg:min-h-[400px]" : "lg:mt-4"}`}
            >
              <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-16 -top-10 -z-10 w-[260px] text-papel/45 transition-transform duration-700 group-hover:rotate-12">
                <path fill="currentColor" d="M47 -63C60 -52 69 -35 73 -17 77 2 75 22 65 37 55 52 37 62 17 69-3 76-25 79-41 70-57 61-67 40-72 18-77-4-77-27-66-42-55-57-32-64-11-68 10-72 34-74 47-63Z" transform="translate(100 100)" />
              </svg>
              <span className={`grid size-[68px] place-items-center rounded-full bg-papel ${tonos[p.tono].trazo}`}>
                <Icono size={30} strokeWidth={1.6} aria-hidden />
              </span>
              <h3 className="mt-auto pt-10 text-[23px] sm:pt-14 font-medium leading-tight tracking-[-.03em]">{p.titulo}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-tinta/70">{p.texto}</p>
              <a href="#visita" className="mt-6 inline-flex w-max items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline">
                Agenda una visita <ArrowUpRight size={16} aria-hidden />
              </a>
            </article>
          );
        })}
      </Subir>
    </section>
  );
}
