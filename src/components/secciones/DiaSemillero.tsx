import Image from "next/image";
import { Clock } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { avances, rutina } from "@/datos/negocio";
import { Chip } from "@/components/base/Piezas";
import { Barra, Subir, TituloRelleno } from "@/components/base/Movimiento";

export default function DiaSemillero() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,10vw,150px)] md:px-10">
      <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
        <Chip tono="maiz">Un día en Semillero</Chip>
        <TituloRelleno className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Un entorno de confianza donde cada día tiene su ritmo
        </TituloRelleno>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <div className="grid gap-5">
          <Subir className="rounded-[28px] bg-salvia p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[24px] font-medium tracking-[-.03em]">La rutina del día</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-papel/70 px-3 py-1 text-[13px] font-medium">
                <Clock size={14} aria-hidden /> Jornada completa
              </span>
            </div>
            <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {rutina.map((r) => (
                <li key={r.hora} className="rounded-[18px] bg-papel px-4 py-3.5">
                  <span className="titulo block text-[22px] font-medium tabular-nums tracking-[-.03em] text-acento">{r.hora}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-snug text-tinta/75">{r.texto}</span>
                </li>
              ))}
            </ol>
          </Subir>

          <Subir retraso={0.1} className="rounded-[28px] bg-papel p-6 md:p-8">
            <h3 className="text-[22px] font-medium tracking-[-.03em]">Informe de avances</h3>
            <p className="mt-1 text-[15px] text-suave">Ejemplo del informe que conversas cada mes con su profe</p>
            <ul className="mt-7 grid gap-6">
              {avances.map((a) => (
                <li key={a.texto}>
                  <div className="mb-2.5 flex justify-between text-[16px]">
                    <span className="font-medium">{a.texto}</span>
                    <span className="tabular-nums text-suave">{a.valor}%</span>
                  </div>
                  <Barra valor={a.valor} />
                </li>
              ))}
            </ul>
          </Subir>
        </div>

        <Subir retraso={0.15} className="relative min-h-[460px] overflow-hidden rounded-[28px]">
          <Image src={imagenes.rutinaTapete.src} alt={imagenes.rutinaTapete.alt} fill sizes="(min-width:1024px) 640px, 92vw" className="object-cover" />
          <div className="absolute inset-x-5 bottom-5 max-w-[340px] rounded-[22px] border border-papel/30 bg-tinta/35 p-5 text-papel backdrop-blur-md md:inset-x-7 md:bottom-7">
            <p className="titulo text-[20px] font-medium leading-snug tracking-[-.02em]">Cero pantallas en el salón</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-papel/85">Recibes fotos y un resumen diario por la app; ellos solo se ocupan de jugar.</p>
          </div>
        </Subir>
      </div>
    </div>
  );
}
