import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const titulo = localFont({
  src: [
    { path: "../fuentes/bricolage-grotesque-latin-500-normal.woff2", weight: "500" },
    { path: "../fuentes/bricolage-grotesque-latin-600-normal.woff2", weight: "600" },
    { path: "../fuentes/bricolage-grotesque-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--fuente-titulo",
  display: "swap",
});

const texto = localFont({
  src: [
    { path: "../fuentes/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "../fuentes/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "../fuentes/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "../fuentes/figtree-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--fuente-texto",
  display: "swap",
});

export const metadata: Metadata = {
  // ejemplo: cambiar por el dominio real
  metadataBase: new URL("https://semillero.dilnic.co"),
  title: "Semillero · Jardín infantil en Bogotá",
  description:
    "Jardín infantil para niños de 1 a 5 años en Bogotá. Grupos de máximo 12 niños, huerta propia, taller de arte y música. Agenda una visita.",
  openGraph: {
    title: "Semillero · Jardín infantil en Bogotá",
    description: "Aprender jugando: huerta, arte, música y cuentos en grupos pequeños. Agenda tu visita.",
    locale: "es_CO",
    type: "website",
    images: ["/imagenes/hero-fondo.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#1e4d3a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${titulo.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
