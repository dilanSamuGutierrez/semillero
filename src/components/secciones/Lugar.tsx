import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { lugarPuntos } from "@/datos/negocio";
import { CirculoIcono } from "@/components/base/Piezas";
import { Dibujar, Subir, TituloRelleno } from "@/components/base/Movimiento";
import { Garabato, Sol } from "@/components/base/Doodles";

export default function Lugar() {
  return (
    <section aria-labelledby="titulo-lugar" className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-[clamp(90px,10vw,150px)] md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div className="relative">
        <div aria-hidden className="absolute -left-4 -top-6 h-[92%] w-[78%] rounded-[46%_54%_40%_60%/52%_40%_60%_48%] bg-mandarina/70" />
        <Subir className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[38%_62%_44%_56%/56%_44%_56%_44%]">
            <Image src={imagenes.lugarGrupo.src} alt={imagenes.lugarGrupo.alt} fill sizes="(min-width:1024px) 680px, 92vw" className="object-cover" />
          </div>
        </Subir>
        <Dibujar className="absolute -bottom-8 left-[28%] w-[150px] text-trazo-mandarina">
          <Garabato className="w-full" />
        </Dibujar>
        <Dibujar className="absolute -right-2 -top-8 w-[70px] text-[#8f86c9]">
          <Sol className="w-full" />
        </Dibujar>
      </div>

      <div>
        <TituloRelleno id="titulo-lugar" className="text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Un lugar donde aprender se siente en casa
        </TituloRelleno>
        <Subir grupo className="mt-10 grid gap-8">
          {lugarPuntos.map((p) => (
            <div key={p.titulo} className="flex gap-5">
              <CirculoIcono icono={p.icono} tono={p.tono} />
              <div>
                <h3 className="text-[21px] font-medium tracking-[-.02em]">{p.titulo}</h3>
                <p className="mt-1.5 max-w-[40ch] text-[16px] leading-relaxed text-suave">{p.texto}</p>
              </div>
            </div>
          ))}
        </Subir>
      </div>
    </section>
  );
}
