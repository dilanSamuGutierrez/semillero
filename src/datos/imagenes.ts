// Rutas centralizadas. Para cambiar una foto, sobrescribe el archivo con el mismo nombre.
// Los prompts de cada imagen están en IMAGENES.md
export const imagenes = {
  heroFondo: { src: "/imagenes/hero-fondo.jpg", alt: "Niña pintando con acuarelas en una mesa de madera del jardín" },
  historiaNina: { src: "/imagenes/historia-nina.jpg", alt: "Niña dibujando con crayones sobre papel kraft" },
  aulaBloques: { src: "/imagenes/aula-bloques.jpg", alt: "Niño construyendo una torre de bloques de madera" },
  checklistNino: { src: "/imagenes/checklist-nino.jpg", alt: "Niño levantando la mano durante el círculo de conversación" },
  rutinaTapete: { src: "/imagenes/rutina-tapete.jpg", alt: "Grupo de niños jugando con su profe sobre el tapete" },
  lugarGrupo: { src: "/imagenes/lugar-grupo.jpg", alt: "Niños sentados en fila aplaudiendo durante la clase de música" },
  actividadHuerta: { src: "/imagenes/actividad-huerta.jpg", alt: "Niña regando plántulas en la huerta del jardín" },
  actividadArte: { src: "/imagenes/actividad-arte.jpg", alt: "Manos de niños pintando y modelando arcilla" },
  actividadMusica: { src: "/imagenes/actividad-musica.jpg", alt: "Niños bailando y tocando pandereta en el salón de movimiento" },
  actividadCuentos: { src: "/imagenes/actividad-cuentos.jpg", alt: "Niños escuchando un cuento en el rincón de lectura" },
  adaptacion1: { src: "/imagenes/adaptacion-1.jpg", alt: "Mamá con su bebé en brazos en la entrada del jardín" },
  adaptacion2: { src: "/imagenes/adaptacion-2.jpg", alt: "Profe saludando a un niño con mochila mientras su papá observa" },
  adaptacion3: { src: "/imagenes/adaptacion-3.jpg", alt: "Niño con mochila entrando a su salón el primer día" },
  familiasMama: { src: "/imagenes/familias-mama.jpg", alt: "Mamá abrazando a su hijo en casa" },
  ctaCirculo: { src: "/imagenes/cta-circulo.jpg", alt: "Niños acostados en círculo sobre el tapete, riendo" },
} as const;

export type ClaveImagen = keyof typeof imagenes;
