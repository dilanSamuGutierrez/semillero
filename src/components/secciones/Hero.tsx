"use client";
import Image from "next/image";
import { useRef } from "react";
import { imagenes } from "@/datos/imagenes";
import { pilaresHero } from "@/datos/negocio";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { Boton, Chip, CirculoIcono } from "@/components/base/Piezas";
import { Brote, Sol } from "@/components/base/Doodles";
import { Dibujar } from "@/components/base/Movimiento";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducido()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".foto", { filter: "blur(22px)", scale: 1.08 }, { filter: "blur(0px)", scale: 1, duration: 1.6 }, 0)
        .fromTo("[data-desenfoque]", { opacity: 0, filter: "blur(14px)", y: 24 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.1, stagger: 0.12 }, 0.25)
        .fromTo(".marcador", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 0.9);
      // propuesta: el brote crece un poco al bajar
      gsap.to(".brote", { scale: 1.25, rotate: -8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".foto", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );

  return (
    <section id="inicio" ref={ref} className="relative isolate overflow-hidden pt-[72px] md:pt-[84px]">
      <div className="foto absolute inset-0 -z-20 origin-center">
        <Image src={imagenes.heroFondo.src} alt={imagenes.heroFondo.alt} fill preload sizes="100vw" className="object-cover object-[70%_center]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_45%_42%,rgb(247_242_234/.88),rgb(247_242_234/.55)_55%,transparent_80%)]" />

      <Dibujar alCargar retraso={0.8} className="absolute left-[7%] top-[18%] hidden w-[92px] text-trazo-maiz md:block">
        <Sol className="w-full" />
      </Dibujar>
      <Dibujar alCargar retraso={1.1} className="absolute left-[16%] top-[44%] hidden w-[64px] text-trazo-salvia lg:block">
        <div className="brote origin-bottom">
          <Brote className="w-full" />
        </div>
      </Dibujar>

      <div className="mx-auto flex max-w-[1320px] flex-col items-center px-5 pb-10 pt-[clamp(56px,9vw,120px)] text-center md:px-10">
        <div data-desenfoque>
          <Chip tono="cielo">Jardín infantil · Bogotá</Chip>
        </div>
        <h1 data-desenfoque className="mt-6 max-w-[16ch] text-[clamp(44px,5.4vw,80px)] font-medium leading-[1.06] tracking-[-.045em]">
          Cada niño merece aprender{" "}
          <span className="relative inline-block whitespace-nowrap">
            <span aria-hidden className="marcador absolute inset-x-[-.12em] bottom-[.06em] -z-10 h-[.42em] origin-left rounded-[.3em] bg-maiz" />
            jugando
          </span>
        </h1>
        <p data-desenfoque className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-tinta/75 md:text-lg">
          Un jardín para niños de 1 a 5 años donde se siembra, se pinta, se canta y se lee todos los días, en grupos pequeños y con profes que los conocen por su nombre.
        </p>
        <div data-desenfoque className="mt-8 flex flex-wrap justify-center gap-3">
          <Boton href="#visita" texto="Agenda tu visita" />
          <Boton href="#actividades" texto="Ver actividades" variante="contorno" className="bg-papel/40 backdrop-blur" />
        </div>
        <p data-desenfoque className="mt-7 inline-flex items-center gap-2.5 text-[14px] font-medium sm:text-[15px]">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-trazo-salvia opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-trazo-salvia" />
          </span>
          Cupos 2027 abiertos · grupos de 12 niños
        </p>

        <ul
          data-desenfoque
          className="mt-[clamp(48px,7vw,96px)] grid w-full grid-cols-2 gap-y-8 rounded-[28px] bg-papel px-4 py-7 shadow-[0_30px_60px_-40px_rgb(40_30_20/.45)] md:grid-cols-4 md:px-2 md:py-9"
        >
          {pilaresHero.map((p, i) => (
            <li key={p.titulo} className={`flex flex-col items-center gap-3 px-3 text-center md:px-6 ${i > 0 ? "md:border-l md:border-dashed md:border-linea" : ""} ${i % 2 === 1 ? "border-l border-dashed border-linea md:border-l" : ""}`}>
              <CirculoIcono icono={p.icono} tono={p.tono} grande />
              <p className="titulo text-[19px] font-medium tracking-[-.02em] md:text-[21px]">{p.titulo}</p>
              <p className="max-w-[22ch] text-[15px] leading-relaxed text-suave">{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
