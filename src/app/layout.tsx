import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/base64";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Codificador Base64 Gratis Online",
    template: "%s | Base64 Encoder",
  },
  description:
    "Codifica y decodifica Base64 al instante. Compatible con texto Unicode y URL-safe Base64. Herramienta gratuita, sin registro, 100% en el navegador.",
  keywords: [
    "codificador base64",
    "base64 online",
    "base64 encoder",
    "base64 decoder",
    "encode base64",
    "decode base64",
    "base64 gratis",
    "base64 url safe",
    "base64 converter",
    "base64 encode online free",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Codificador Base64 Gratis Online",
    description:
      "Codifica y decodifica Base64. Soporte Unicode, URL-safe. Sin registro, gratis. Por MACM.",
    url: SITE_URL,
    siteName: "Base64 Encoder — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Codificador Base64 Gratis Online",
    description: "Codifica y decodifica Base64 gratis. Sin registro. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/Base64Tool"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
