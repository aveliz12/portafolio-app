import type { Metadata } from "next";
import { Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

// En Vercel se usa el dominio de producción para las imágenes al compartir el enlace.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Alexander Véliz · Desarrollador Full Stack",
  description:
    "Ingeniero en Software en Ibarra, Ecuador. Construyo apps web y móviles completas con Angular, React, Flutter, Django y GraphQL.",
  openGraph: {
    title: "Alexander Véliz · Desarrollador Full Stack",
    description:
      "Apps web y móviles completas: la interfaz, la API y la base de datos.",
    images: ["/img/alexander.jpg"],
    locale: "es_EC",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
