import type { Metadata } from "next";
import { Source_Serif_4, Hanken_Grotesk } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/Header";

const sourceSerif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-serif", display: "swap" });
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = { title: "PYME Noticias | Seguir Creciendo", description: "Empoderando el éxito empresarial en Colombia y Latinoamérica con información estratégica y veraz." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sourceSerif.variable} ${hankenGrotesk.variable}`}>
      <body className="bg-frame-maroon">
        <div className="min-h-screen border-[14px] md:border-[20px] border-frame-maroon bg-paper-cream">
          <Header />
          {children}
          <footer className="bg-ink-black text-surface-bright">
            <div className="max-w-content mx-auto px-grid-margin py-section-gap text-center">
              <h3 className="text-headline-md font-serif font-semibold mb-4">PYME Noticias</h3>
              <p className="text-body-md opacity-80 mb-8">Información, inspiración y recursos esenciales para la comunidad empresarial de Colombia.</p>
              <div className="flex justify-center gap-8 mb-12 label-caps opacity-80">
                {["Sobre Nosotros","Comunidad","Publicidad","Privacidad","Contacto"].map((l) => (
                  <span key={l} className="hover:opacity-100 cursor-pointer">{l}</span>
                ))}
              </div>
              <p className="text-body-md opacity-60">© 2026 PYME Noticias. Seguir Creciendo. — Creado por Creategia Comunicaciones</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
