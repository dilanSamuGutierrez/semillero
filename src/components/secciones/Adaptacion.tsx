import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { adaptacion } from "@/datos/negocio";
import { Chip, tonos } from "@/components/base/Piezas";
import { Subir, TituloRelleno } from "@/components/base/Movimiento";
import { FlechaPunteada } from "@/components/base/Doodles";

export default function Adaptacion() {
  return (
    <section id="adaptacion" aria-labelledby="titulo-adaptacion" className="bg-fondo">
      <div className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,10vw,150px)] md:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Chip tono="mandarina">Adaptación</Chip>
            <TituloRelleno id="titulo-adaptacion" className="mt-6 max-w-[18ch] text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
              Del abrazo de casa a su salón, paso a paso
            </TituloRelleno>
          </div>
          <Subir>
            <p className="max-w-[44ch] text-[17px] leading-[1.7] text-suave">
              La llegada al jardín es un cambio grande para todos. Por eso la hacemos sin afanes: primero conocen el lugar, luego a su profe y después llegan las jornadas completas.
            </p>
            <FlechaPunteada className="mt-4 hidden w-[180px] text-trazo-mandarina lg:block" />
          </Subir>
        </div>

        <Subir grupo className="-mx-5 mt-14 grid auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] snap-x snap-mandatory md:mx-0 md:mt-16 md:grid-flow-row md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {adaptacion.map((p, i) => {
            const foto = imagenes[p.imagen];
            return (
              <article key={p.numero} className={`snap-start rounded-[28px] bg-papel p-3 pb-8 shadow-[0_30px_60px_-45px_rgb(40_30_20/.5)] ${i === 1 ? "md:translate-y-10" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                  <Image src={foto.src} alt={foto.alt} fill sizes="(min-width:768px) 400px, 92vw" className="object-cover" />
                </div>
                <div className="-mt-7 flex flex-col items-center px-5 text-center">
                  <span className={`titulo relative grid size-14 place-items-center rounded-full border-4 border-papel text-[18px] font-semibold tabular-nums ${tonos[p.tono].fondo}`}>{p.numero}</span>
                  <h3 className="mt-4 text-[23px] font-medium tracking-[-.03em]">{p.titulo}</h3>
                  <p className="mt-2 max-w-[30ch] text-[16px] leading-relaxed text-suave">{p.texto}</p>
                </div>
              </article>
            );
          })}
        </Subir>
      </div>
    </section>
  );
}
