"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { edades, enlaceMapa, enlaceWhatsApp, horasVisita, jornadas, negocio } from "@/datos/negocio";
import { Chip } from "@/components/base/Piezas";
import { Subir, TituloRelleno } from "@/components/base/Movimiento";

type Dia = { clave: string; corto: string; numero: number; largo: string };

// próximos 5 días hábiles, calculados en el navegador para no desfasar el render del servidor
function proximosDias(): Dia[] {
  const dias: Dia[] = [];
  const d = new Date();
  while (dias.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    dias.push({
      clave: d.toISOString().slice(0, 10),
      corto: d.toLocaleDateString("es-CO", { weekday: "short" }).replace(".", ""),
      numero: d.getDate(),
      largo: d.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" }).replace(",", ""),
    });
  }
  return dias;
}

function Opcion({ activo, onClick, children, etiqueta }: { activo: boolean; onClick: () => void; children: React.ReactNode; etiqueta?: string }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      aria-label={etiqueta}
      onClick={onClick}
      className={`rounded-[16px] px-4 py-2.5 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento ${
        activo ? "bg-acento text-papel" : "bg-papel text-tinta hover:bg-papel/70"
      }`}
    >
      {children}
    </button>
  );
}

export default function AgendaVisita() {
  const [dias, setDias] = useState<Dia[]>([]);
  const [edad, setEdad] = useState(edades[2]);
  const [dia, setDia] = useState<string>("");
  const [hora, setHora] = useState(horasVisita[1]);
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const lista = proximosDias();
    setDias(lista);
    setDia(lista[0].clave);
  }, []);

  const diaElegido = dias.find((d) => d.clave === dia);
  const mensaje = useMemo(() => {
    const quien = nombre.trim() ? `Soy ${nombre.trim()}. ` : "";
    const cuando = diaElegido ? `el ${diaElegido.largo} a las ${hora}` : `a las ${hora}`;
    return `Hola, Semillero. ${quien}Quiero agendar una visita al jardín ${cuando}; mi hijo o hija tiene ${edad}.`;
  }, [nombre, diaElegido, hora, edad]);

  return (
    <section id="visita" aria-labelledby="titulo-visita" className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-[clamp(90px,10vw,150px)] md:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <Chip tono="salvia">Agenda tu visita</Chip>
        <TituloRelleno id="titulo-visita" className="mt-6 text-[clamp(34px,3.9vw,56px)] font-medium leading-[1.08] tracking-[-.04em]">
          Ven a conocernos con tu hijo
        </TituloRelleno>
        <Subir>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.7] text-suave">
            La visita dura 45 minutos: recorremos los salones, la huerta y la cocina, y resolvemos todas tus preguntas. Elige un horario y te confirmamos por WhatsApp.
          </p>
        </Subir>

        <Subir grupo className="mt-10 grid gap-3 sm:grid-cols-2">
          {jornadas.map((j) => (
            <div key={j.nombre} className="rounded-[24px] border border-linea p-6">
              <p className="titulo text-[19px] font-medium tracking-[-.02em]">{j.nombre}</p>
              <p className="mt-1 text-[14.5px] text-suave">{j.horario}</p>
              <p className="titulo mt-5 text-[34px] font-medium tabular-nums leading-none tracking-[-.04em]">
                {j.precio}
                <span className="ml-1 font-sans text-[14px] font-normal tracking-normal text-suave">/ mes</span>
              </p>
              <p className="mt-2 text-[14px] text-suave">{j.detalle}</p>
            </div>
          ))}
        </Subir>
        <p className="mt-3 text-[13px] text-suave">Pensiones de ejemplo, en pesos colombianos.</p>

        <ul className="mt-8 grid gap-3 text-[15.5px]">
          <li>
            <a href={enlaceMapa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:underline">
              <MapPin size={18} className="text-trazo-salvia" aria-hidden /> {negocio.direccion} <span className="text-suave">(ejemplo)</span>
            </a>
          </li>
          <li className="inline-flex items-center gap-3">
            <Clock size={18} className="text-trazo-salvia" aria-hidden /> {negocio.horario} <span className="text-suave">(ejemplo)</span>
          </li>
          <li>
            <a href={`tel:+${negocio.whatsapp}`} className="inline-flex items-center gap-3 hover:underline">
              <Phone size={18} className="text-trazo-salvia" aria-hidden /> {negocio.telefonoVisible} <span className="text-suave">(ejemplo)</span>
            </a>
          </li>
        </ul>
      </div>

      <Subir className="rounded-[32px] bg-salvia p-6 md:p-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(enlaceWhatsApp(mensaje), "_blank", "noopener,noreferrer");
          }}
          className="grid gap-8"
        >
          <fieldset>
            <legend className="titulo text-[19px] font-medium tracking-[-.02em]">¿Qué edad tiene?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {edades.map((e) => (
                <Opcion key={e} activo={edad === e} onClick={() => setEdad(e)}>
                  {e}
                </Opcion>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="titulo text-[19px] font-medium tracking-[-.02em]">Elige el día</legend>
            <div className="mt-3 grid min-h-[76px] grid-cols-5 gap-2">
              {dias.map((d) => (
                <Opcion key={d.clave} activo={dia === d.clave} onClick={() => setDia(d.clave)} etiqueta={d.largo}>
                  <span className="block text-[13px] capitalize opacity-75">{d.corto}</span>
                  <span className="titulo block text-[24px] tabular-nums leading-tight">{d.numero}</span>
                </Opcion>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="titulo text-[19px] font-medium tracking-[-.02em]">Y la hora</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {horasVisita.map((h) => (
                <Opcion key={h} activo={hora === h} onClick={() => setHora(h)}>
                  {h}
                </Opcion>
              ))}
            </div>
          </fieldset>

          <label className="grid gap-2">
            <span className="titulo text-[19px] font-medium tracking-[-.02em]">Tu nombre <span className="font-sans text-[14px] font-normal text-suave">(opcional)</span></span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              autoComplete="name"
              placeholder="Ej. Laura Méndez"
              className="rounded-[16px] border border-transparent bg-papel px-4 py-3.5 text-[16px] outline-none placeholder:text-suave/70 focus:border-acento"
            />
          </label>

          <div className="rounded-[20px] bg-papel/60 p-4 text-[14.5px] leading-relaxed text-tinta/75" aria-live="polite">
            <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[.1em] text-tinta/55">Mensaje que se enviará</span>
            {mensaje}
          </div>

          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-acento px-6 py-4 text-[16px] font-semibold text-papel transition-colors hover:bg-acento-claro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
          >
            Agendar por WhatsApp
            <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </button>
        </form>
      </Subir>
    </section>
  );
}
