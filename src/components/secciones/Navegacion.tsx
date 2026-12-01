"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navegacion } from "@/datos/negocio";
import { Boton, Logo, TextoRoll } from "@/components/base/Piezas";

export default function Navegacion() {
  const [abierto, setAbierto] = useState(false);
  const [sombra, setSombra] = useState(false);

  useEffect(() => {
    const revisar = () => setSombra(scrollY > 24);
    revisar();
    addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);

  useEffect(() => {
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", cerrar);
    return () => removeEventListener("keydown", cerrar);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-papel transition-shadow duration-300 ${sombra ? "shadow-[0_10px_30px_-22px_rgb(0_0_0/.4)]" : ""}`}>
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 md:h-[84px] md:px-10">
        <a href="#inicio" aria-label="Semillero, ir al inicio" onClick={() => setAbierto(false)}>
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
          {navegacion.map((e) => (
            <a key={e.href} href={e.href} className="group">
              <TextoRoll texto={e.texto} />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Boton href="#visita" texto="Agenda tu visita" />
          </div>
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="grid size-11 place-items-center rounded-full bg-fondo lg:hidden"
          >
            {abierto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!abierto}
        className="border-t border-linea bg-papel px-5 pb-8 pt-4 lg:hidden"
      >
        <nav aria-label="Menú móvil" className="grid">
          {navegacion.map((e) => (
            <a
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className="titulo border-b border-linea py-4 text-[26px] font-medium tracking-[-.03em]"
            >
              {e.texto}
            </a>
          ))}
        </nav>
        <Boton href="#visita" texto="Agenda tu visita" className="mt-6 w-full" onClick={() => setAbierto(false)} />
      </div>
    </header>
  );
}
