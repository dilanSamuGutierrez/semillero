"use client";
import Image from "next/image";
import { useRef } from "react";
import { imagenes } from "@/datos/imagenes";
import { actividades } from "@/datos/negocio";
import { Chip, tonos } from "@/components/base/Piezas";
import { TituloRelleno } from "@/components/base/Movimiento";
import { doodlesActividad } from "@/components/base/Doodles";
import { gsap, useGSAP, reducido } from "@/lib/gsap";

const etiquetaTono = ["bg-mandarina", "bg-salvia", "bg-cielo", "bg-maiz"];

export default function Actividades() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducido()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tarjetas = gsap.utils.toArray<HTMLElement>(".apilada");
        tarjetas.forEach((t, i) => {
          const siguiente = tarjetas[i + 1];
          if (!siguiente) return;
          gsap.to(t.firstElementChild, {
            scale: 0.94,
            ease: "none",
            scrollTrigger: { trigger: siguiente, start: "top 85%", end: "top 20%", scrub: true },
          });
        });
      });
      gsap.utils.toArray<HTMLElement>(".apilada").forEach((t) => {
        gsap.fromTo(t.querySelector(".nota"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 60%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <section id="actividades" ref={ref} aria-labelledby="titulo-actividades" className="mx-auto max-w-[1320px] px-5 pb-[clamp(90px,10vw,150px)] md:px-10">
      <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
        <Chip tono="salvia">Nuestras actividades</Chip>
        <TituloRelleno id="titulo-actividades" className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Cada semana, cuatro aventuras para aprender jugando
        </TituloRelleno>
      </div>

      <ol className="mt-14 grid gap-6 md:gap-10">
        {actividades.map((a, i) => {
          const Doodle = doodlesActividad[a.doodle];
          const foto = imagenes[a.imagen];
          return (
            <li key={a.numero} className="apilada md:sticky" style={{ top: `${104 + i * 18}px` }}>
              <article className={`origin-top rounded-[34px] p-3 md:p-4 ${tonos[a.tono].fondo}`}>
                <div className="grid gap-3 md:grid-cols-2 md:gap-4">
                  <div className="relative flex flex-col overflow-hidden rounded-[26px] bg-papel p-6 md:min-h-[540px] md:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-[clamp(28px,2.8vw,40px)] font-medium leading-[1.05] tracking-[-.04em]">{a.titulo}</h3>
                      <span className="titulo text-[clamp(28px,2.8vw,40px)] font-medium tabular-nums tracking-[-.04em]">{a.numero}</span>
                    </div>
                    <p className="mt-4 max-w-[46ch] text-[16.5px] leading-[1.7] text-suave">{a.texto}</p>
                    <Doodle className={`mt-6 w-[78px] ${tonos[a.tono].trazo}`} />
                    <p className="titulo mt-auto pt-8 text-[18px] font-medium">Lo que trabajamos</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.etiquetas.map((e, j) => (
                        <li key={e} className={`rounded-full px-4 py-2 text-[14px] font-semibold text-tinta/80 ${etiquetaTono[(j + i) % 4]}`}>
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative min-h-[380px] overflow-hidden rounded-[26px] md:min-h-0">
                    <Image src={foto.src} alt={foto.alt} fill sizes="(min-width:768px) 620px, 92vw" className="object-cover" />
                    <div className="nota absolute bottom-4 left-4 right-4 max-w-[380px] rounded-[22px] border border-papel/35 bg-tinta/35 p-5 text-papel backdrop-blur-md md:bottom-6 md:left-6">
                      <p className="text-[13px] font-semibold uppercase tracking-[.1em] text-papel/80">{a.nota.titulo}</p>
                      <p className="titulo mt-1.5 text-[19px] font-medium leading-snug tracking-[-.02em]">{a.nota.texto}</p>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
