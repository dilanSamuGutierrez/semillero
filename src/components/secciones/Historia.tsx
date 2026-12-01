import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { historiaPuntos } from "@/datos/negocio";
import { Boton, Chip, CirculoIcono, iconos } from "@/components/base/Piezas";
import { Dibujar, Flotar, Subir, TituloRelleno } from "@/components/base/Movimiento";
import { FlechaPunteada, Lapiz, Estrella } from "@/components/base/Doodles";

const tonosPuntos = ["maiz", "mandarina", "salvia"] as const;

export default function Historia() {
  const Destacado = iconos.Shapes;
  return (
    <section id="historia" className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-[clamp(80px,10vw,150px)] md:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-[600px]">
        <Dibujar className="absolute -top-10 left-[14%] z-10 w-[90px] text-[#8f86c9] md:w-[110px]">
          <Lapiz className="w-full" />
        </Dibujar>
        <Dibujar className="absolute right-[2%] top-[18%] z-10 w-[46px] text-trazo-maiz">
          <Estrella className="w-full" />
        </Dibujar>
        <Subir className="relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[58%_42%_50%_50%/44%_52%_48%_56%] bg-maiz" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[58%_42%_50%_50%/44%_52%_48%_56%]">
            <Image src={imagenes.historiaNina.src} alt={imagenes.historiaNina.alt} fill sizes="(min-width:1024px) 600px, 90vw" className="object-cover" />
          </div>
        </Subir>
        <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-6 w-[200px] text-trazo-maiz/80">
          <FlechaPunteada className="w-full" />
        </div>
        <Flotar velocidad={0.35} className="absolute -left-2 top-[34%] md:-left-10">
          <div className="grid w-[150px] justify-items-center gap-2 rounded-[22px] bg-papel px-4 py-5 text-center shadow-[0_24px_50px_-28px_rgb(40_30_20/.45)]">
            <Destacado className="text-trazo-mandarina" size={34} strokeWidth={1.6} aria-hidden />
            <span className="text-[15px] font-medium leading-snug">Aprender haciendo</span>
          </div>
        </Flotar>
      </div>

      <div>
        <Chip tono="cielo">Nuestra historia</Chip>
        <TituloRelleno className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Más que un salón, un lugar para echar raíces
        </TituloRelleno>
        <Subir>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.7] text-suave">
            Semillero nació de una idea sencilla: los niños aprenden mejor con las manos ocupadas y el corazón tranquilo. Por eso cambiamos las planas por la huerta, el barro y los cuentos, y los grupos grandes por profes que conocen a cada familia.
          </p>
        </Subir>
        <Subir grupo className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-0">
          {historiaPuntos.map((p, i) => (
            <div key={p.titulo} className={`flex items-center gap-4 sm:flex-col sm:px-5 sm:text-center ${i > 0 ? "sm:border-l sm:border-dashed sm:border-linea" : "sm:pl-0"}`}>
              <CirculoIcono icono={p.icono} tono={tonosPuntos[i]} />
              <div>
                <h3 className="text-[19px] font-medium tracking-[-.02em]">{p.titulo}</h3>
                <p className="mt-1 text-[15px] text-suave">{p.texto}</p>
              </div>
            </div>
          ))}
        </Subir>
        <Subir className="mt-10">
          <Boton href="#visita" texto="Conoce el jardín en persona" />
        </Subir>
      </div>
    </section>
  );
}
