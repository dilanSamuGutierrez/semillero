"use client";
import Image from "next/image";
import { useRef } from "react";
import { Camera, MessageCircle } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { enlaceMapa, enlaceWhatsApp, navegacion, negocio } from "@/datos/negocio";
import { Boton, Logo } from "@/components/base/Piezas";
import { gsap, useGSAP, reducido } from "@/lib/gsap";

export default function Cierre() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducido()) return;
      gsap.fromTo(".fondo-banner", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".texto-banner", { y: 40, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
    },
    { scope: ref },
  );

  return (
    <div className="patron bg-fondo">
      <div ref={ref} className="mx-auto max-w-[1400px] px-3 pt-[clamp(48px,6vw,80px)] md:px-10">
        <section aria-labelledby="titulo-banner" className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden rounded-[32px] px-6 py-20 text-center md:min-h-[540px]">
          <div className="fondo-banner absolute inset-x-0 -inset-y-[12%] -z-20">
            <Image src={imagenes.ctaCirculo.src} alt={imagenes.ctaCirculo.alt} fill sizes="(min-width:1400px) 1320px, 96vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-tinta/45" />
          <div className="texto-banner flex flex-col items-center">
            <h2 id="titulo-banner" className="max-w-[20ch] text-[clamp(32px,4vw,56px)] font-medium leading-[1.08] tracking-[-.04em] text-papel">
              Que su primera escuela sea un lugar al que quiera volver
            </h2>
            <Boton href="#visita" texto="Agenda tu visita" variante="blanco" className="mt-8" />
          </div>
        </section>
      </div>

      <footer className="mx-auto max-w-[1320px] px-5 pb-8 pt-[clamp(64px,7vw,100px)] md:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-[34ch] text-[16px] leading-relaxed text-tinta/70">{negocio.descripcion}</p>
            <div className="mt-6 flex gap-3">
              <a href={negocio.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-tinta/20 transition-colors hover:bg-tinta hover:text-papel">
                <Camera size={18} aria-hidden />
              </a>
              <a href={enlaceWhatsApp("Hola, Semillero. Quiero más información sobre el jardín.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full border border-tinta/20 transition-colors hover:bg-tinta hover:text-papel">
                <MessageCircle size={18} aria-hidden />
              </a>
            </div>
          </div>
          <nav aria-label="Pie de página">
            <h2 className="text-[20px] font-medium tracking-[-.02em]">Explora</h2>
            <ul className="mt-5 grid gap-3 text-[16px] text-tinta/75">
              {navegacion.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="hover:text-tinta hover:underline">{e.texto}</a>
                </li>
              ))}
              <li><a href="#visita" className="hover:text-tinta hover:underline">Agenda tu visita</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="text-[20px] font-medium tracking-[-.02em]">Dirección</h2>
            <a href={enlaceMapa} target="_blank" rel="noopener noreferrer" className="mt-5 block max-w-[26ch] text-[16px] leading-relaxed text-tinta/75 hover:underline">
              {negocio.direccion}
            </a>
            <p className="mt-2 text-[14px] text-suave">{negocio.horario}</p>
          </div>
          <div>
            <h2 className="text-[20px] font-medium tracking-[-.02em]">Contacto</h2>
            <ul className="mt-5 grid gap-3 text-[16px] text-tinta/75">
              <li><a href={`tel:+${negocio.whatsapp}`} className="hover:underline">{negocio.telefonoVisible}</a></li>
              <li><a href={`mailto:${negocio.correo}`} className="hover:underline">{negocio.correo}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-tinta/10 pt-6 text-[14px] text-tinta/60 sm:flex-row">
          <p>© 2026 Semillero · Jardín infantil conceptual. Dirección, contacto y pensiones son de ejemplo.</p>
          <p>Diseño y desarrollo: DILNIC Studio</p>
        </div>
      </footer>
    </div>
  );
}
