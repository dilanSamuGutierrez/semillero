import Navegacion from "@/components/secciones/Navegacion";
import Hero from "@/components/secciones/Hero";
import Historia from "@/components/secciones/Historia";
import Pilares from "@/components/secciones/Pilares";
import Aula, { Onda } from "@/components/secciones/Aula";
import DiaSemillero from "@/components/secciones/DiaSemillero";
import Lugar from "@/components/secciones/Lugar";
import Actividades from "@/components/secciones/Actividades";
import Adaptacion from "@/components/secciones/Adaptacion";
import Preguntas from "@/components/secciones/Preguntas";
import AgendaVisita from "@/components/secciones/AgendaVisita";
import Cierre from "@/components/secciones/Cierre";

export default function Inicio() {
  return (
    <>
      <Navegacion />
      <main>
        <Hero />
        <Historia />
        <Pilares />
        <section aria-label="Así es el aula" className="relative">
          <Onda />
          <div className="bg-fondo">
            <Aula />
            <DiaSemillero />
          </div>
          <Onda color="fill-fondo rotate-180" />
        </section>
        <Lugar />
        <Actividades />
        <Adaptacion />
        <Preguntas />
        <AgendaVisita />
      </main>
      <Cierre />
    </>
  );
}
