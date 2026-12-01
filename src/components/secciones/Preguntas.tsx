"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { enlaceWhatsApp, preguntas } from "@/datos/negocio";
import { Chip } from "@/components/base/Piezas";
import { Subir, TituloRelleno } from "@/components/base/Movimiento";

export default function Preguntas() {
  const [actual, setActual] = useState(0);
  const total = preguntas.length;
  const ir = (paso: number) => setActual((a) => (a + paso + total) % total);
  const p = preguntas[actual];

  return (
    <section id="preguntas" aria-labelledby="titulo-preguntas" className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,10vw,150px)] md:px-10">
      <Chip tono="maiz">Familias</Chip>
      <TituloRelleno id="titulo-preguntas" className="mt-6 max-w-[17ch] text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
        Lo que nos preguntan las familias antes de llegar
      </TituloRelleno>

      <Subir className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.45fr]">
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px]">
          <Image src={imagenes.familiasMama.src} alt={imagenes.familiasMama.alt} fill sizes="(min-width:1024px) 520px, 92vw" className="object-cover" />
          <a
            href={enlaceWhatsApp("Hola, Semillero. Tengo una pregunta sobre el jardín:")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir una pregunta por WhatsApp"
            className="absolute bottom-5 right-5 grid size-14 place-items-center rounded-full bg-papel text-acento transition-transform hover:scale-105"
          >
            <MessageCircle size={22} aria-hidden />
          </a>
        </div>

        <div
          role="group"
          aria-roledescription="carrusel"
          aria-label="Preguntas frecuentes"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") ir(1);
            if (e.key === "ArrowLeft") ir(-1);
          }}
          className="flex flex-col rounded-[28px] bg-cielo/70 p-7 outline-none focus-visible:ring-2 focus-visible:ring-acento md:p-12"
        >
          <div className="flex items-center justify-between">
            <span aria-hidden className="titulo text-[96px] font-semibold leading-[.7] text-trazo-cielo/40">?</span>
            <span className="tabular-nums text-[15px] font-medium text-tinta/60">
              {String(actual + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <div aria-live="polite" key={actual} className="mt-8 animate-[subir_.45s_ease-out] motion-reduce:animate-none">
            <h3 className="text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.2] tracking-[-.03em]">{p.pregunta}</h3>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.7] text-tinta/75">{p.respuesta}</p>
          </div>
          <div className="mt-auto flex items-end justify-between gap-4 pt-10">
            <div className="flex gap-1.5" aria-hidden>
              {preguntas.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === actual ? "w-8 bg-acento" : "w-1.5 bg-tinta/20"}`} />
              ))}
            </div>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => ir(-1)} aria-label="Pregunta anterior" className="grid size-12 place-items-center rounded-full bg-papel transition hover:bg-acento hover:text-papel">
                <ArrowLeft size={18} aria-hidden />
              </button>
              <button type="button" onClick={() => ir(1)} aria-label="Pregunta siguiente" className="grid size-12 place-items-center rounded-full bg-papel transition hover:bg-acento hover:text-papel">
                <ArrowRight size={18} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </Subir>
    </section>
  );
}
