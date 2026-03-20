import type { Metadata } from "next";
import Base64Tool from "../components/Base64Tool";
import { MdCode } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/base64";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/base64";

export const metadata: Metadata = {
  title: "Codificador y Decodificador Base64 Online Gratis",
  description:
    "Codifica y decodifica Base64 al instante. Soporte Unicode completo, modo URL-safe. Sin registro, gratis, 100% en el navegador.",
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Codificador Base64 Gratis Online",
  url: SITE_URL,
  description:
    "Codifica y decodifica Base64 al instante con soporte Unicode y modo URL-safe. Sin registro, 100% en el navegador.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "Codificador Base64",
    "Decodificador Base64",
    "Base64 URL-safe",
    "Soporte Unicode completo",
    "Ratio entrada/salida",
    "Copiar al portapapeles",
    "Sin registro",
    "100% en navegador",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdCode className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Codificador y Decodificador Base64 Online Gratis
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Convierte texto a Base64 y viceversa al instante. Compatible con Unicode y URL-safe.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          {/* Tool */}
          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <Base64Tool locale="es" />
          </div>

          {/* Feature cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🔄",
                title: "Encode y Decode",
                desc: "Codifica texto plano a Base64 y decodifica Base64 a texto con un simple toggle. El resultado se calcula en tiempo real.",
              },
              {
                icon: "🔗",
                title: "Modo URL-safe",
                desc: "Reemplaza + por - y / por _ eliminando el relleno =. Imprescindible para JWT, OAuth 2.0 y parámetros de URL.",
              },
              {
                icon: "🌍",
                title: "Unicode completo",
                desc: "Compatible con tildes, eñes, emojis y cualquier carácter Unicode. Convierte a UTF-8 antes de codificar.",
              },
            ].map((item) => (
              <div key={item.icon} className="glass rounded-xl border border-border/15 p-5">
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* How to use */}
          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Cómo usar el codificador Base64</h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Selecciona el modo Codificar para convertir texto plano a Base64, o Decodificar para hacer la operación inversa." },
                { n: 2, text: "Escribe o pega tu texto en el panel izquierdo. El resultado aparece automáticamente en el panel derecho en tiempo real." },
                { n: 3, text: "Activa URL-safe si el resultado va a formar parte de una URL o parámetro de query string (reemplaza + por - y / por _)." },
                { n: 4, text: "Usa el botón Copiar para llevarte el resultado al portapapeles, o el botón ⇄ para intercambiar input y output." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {step.n}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQ */}
          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Qué es Base64?",
                a: "Base64 es un esquema de codificación que convierte datos binarios en texto ASCII usando 64 caracteres (A-Z, a-z, 0-9, + y /). Se usa ampliamente para transmitir datos binarios a través de sistemas que solo soportan texto, como correos electrónicos (MIME), data URIs en CSS/HTML o tokens JWT.",
              },
              {
                q: "¿Para qué se usa Base64 URL-safe?",
                a: "El estándar Base64 usa los caracteres + y / que tienen significado especial en URLs. La variante URL-safe los reemplaza por - y _ respectivamente, y elimina el relleno = final. Es el formato estándar para JWT (JSON Web Tokens) y autenticación OAuth 2.0.",
              },
              {
                q: "¿Cuánto aumenta el tamaño al codificar en Base64?",
                a: "Base64 aumenta el tamaño aproximadamente un 33%. Cada 3 bytes de datos originales se convierten en 4 caracteres Base64. La herramienta muestra el ratio exacto para que puedas calcularlo con tus datos reales.",
              },
              {
                q: "¿Funciona con emojis y caracteres especiales?",
                a: "Sí. La herramienta convierte el texto a UTF-8 antes de codificarlo, por lo que funciona correctamente con cualquier carácter Unicode: tildes, eñes, emojis, caracteres chinos, árabes, etc.",
              },
              {
                q: "¿Se envían mis datos a algún servidor?",
                a: "No. Toda la codificación y decodificación ocurre íntegramente en tu navegador usando las APIs nativas de JavaScript (btoa/atob). Ningún dato sale de tu dispositivo.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-border/20 bg-white/3 p-5">
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Embed */}
          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">Integra el codificador en tu web</h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este codificador Base64 en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="break-all text-xs text-green-400">
                {`<iframe src="${EMBED_URL}" width="100%" height="600" style="border:none;border-radius:12px;" title="Base64 Encoder Decoder — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Enlace con atribución:</p>
              <code className="break-all text-xs text-green-400">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Codificador Base64 gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
