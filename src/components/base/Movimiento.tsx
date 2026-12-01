"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

type Etiqueta = "h1" | "h2" | "h3" | "p" | "div";

// Titular que aparece en gris y se rellena a tinta palabra por palabra con el scroll
export function TituloRelleno({ as = "h2", id, className, children }: { as?: Etiqueta; id?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const Tag = as;
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      SplitText.create(ref.current, {
        type: "words",
        autoSplit: true,
        onSplit: (s) =>
          gsap.fromTo(
            s.words,
            { color: "#c4c0b7" },
            {
              color: "#1c211d",
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 48%", scrub: 0.6 },
            },
          ),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

// Aparece subiendo; con grupo anima a los hijos en cascada
export function Subir({ grupo = false, retraso = 0, className, children }: { grupo?: boolean; retraso?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      const objetivo = grupo ? Array.from(ref.current.children) : ref.current;
      if (grupo) gsap.set(ref.current, { opacity: 1 });
      gsap.fromTo(
        objetivo,
        { y: 46, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: retraso,
          ease: "power3.out",
          stagger: grupo ? 0.1 : 0,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        },
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} data-revelar className={className}>
      {children}
    </div>
  );
}

// Número que sube al entrar en pantalla
export function Contador({ valor, sufijo = "", className }: { valor: number; sufijo?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    if (!ref.current || reducido()) return;
    const o = { v: 0 };
    ref.current.textContent = "0" + sufijo;
    gsap.to(o, {
      v: valor,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(o.v) + sufijo;
      },
      scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
    });
  });
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {valor}
      {sufijo}
    </span>
  );
}

// Barra de progreso que se llena al entrar
export function Barra({ valor, className }: { valor: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    if (!ref.current || reducido()) return;
    gsap.fromTo(
      ref.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } },
    );
  });
  return (
    <span className={`block h-2 overflow-hidden rounded-full bg-tinta/8 ${className ?? ""}`}>
      <span ref={ref} className="block h-full origin-left rounded-full bg-acento-claro" style={{ width: `${valor}%` }} />
    </span>
  );
}

// Dibuja los trazos SVG ([data-trazo]) que contiene al entrar en pantalla
export function Dibujar({ alCargar = false, retraso = 0, className, children }: { alCargar?: boolean; retraso?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      const trazos = ref.current.querySelectorAll<SVGGeometryElement>("[data-trazo]");
      trazos.forEach((t) => {
        const largo = t.getTotalLength();
        gsap.set(t, { strokeDasharray: largo, strokeDashoffset: largo });
      });
      gsap.to(trazos, {
        strokeDashoffset: 0,
        duration: 1.4,
        delay: retraso,
        ease: "power2.inOut",
        stagger: 0.12,
        scrollTrigger: alCargar ? undefined : { trigger: ref.current, start: "top 90%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none ${className ?? ""}`}>
      {children}
    </div>
  );
}

// Capa que se desplaza un poco más rápido que el scroll
export function Flotar({ velocidad = 0.2, className, children }: { velocidad?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    gsap.to(ref.current, {
      y: () => -velocidad * innerHeight * 0.5,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
