import type { Metadata } from "next";
import { Source_Serif_4, Hanken_Grotesk } from "next/font/google";
import "../styles/globals.css";
import Link from "next/link";
const sourceSerif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-serif", display: "swap" });
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans", display: "swap" });
export const metadata: Metadata = { title: "PYME Noticias | Seguir Creciendo", description: "Empoderando el éxito empresarial en Colombia y Latinoamérica con información estratégica y veraz." };
const NAV = ["Finanzas", "Tecnología", "Liderazgo", "Mercados", "Convocatorias", "Opinión"];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sourceSerif.variable} ${hankenGrotesk.variable}`}>
      <body>
        {/* TICKER */}
        <div className="w-full bg-paper-cream border-b border-outline-variant py-2 px-grid-margin">
          <div className="max-w-content mx-auto flex items-center overflow-hidden">
            <span className="bg-editorial-red text-white px-2 py-0.5 label-caps mr-4 shrink-0">VIVO</span>
            <div className="ticker-wrap w-full"><div className="ticker-content"><span className="mx-8 font-bold text-editorial-red">PYME Noticias — tu fuente de información empresarial —</span><span className="mx-8">Seguir Creciendo —</span><span className="mx-8 font-bold text-editorial-red">PYME Noticias — tu fuente de información empresarial —</span><span className="mx-8">Seguir Creciendo —</span></div></div>
          </div>
        </div>
        {/* HEADER */}
        <header className="bg-surface sticky top-0 z-50 border-b border-outline-variant">
          <div className="flex flex-col items-center w-full px-grid-margin max-w-content mx-auto py-4">
            <div className="flex justify-between items-center w-full mb-4">
              <Link href="/" className="text-headline-lg font-serif font-bold text-editorial-red tracking-tight">PYME Noticias</Link>
              <Link href="/" className="hidden md:block bg-primary text-white px-6 py-2 label-caps hover:bg-on-primary-container transition-all">Suscribirse</Link>
            </div>
            <nav className="hidden md:flex space-x-8">{NAV.map(c => <Link key={c} href={`/categorias/${c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}`} className="text-on-surface-variant hover:text-editorial-red transition-colors label-caps">{c}</Link>)}</nav>
          </div>
        </header>
        {children}
        {/* FOOTER */}
        <footer className="bg-ink-black text-surface-bright mt-section-gap">
          <div className="max-w-content mx-auto px-grid-margin py-section-gap text-center">
            <h3 className="text-headline-md font-serif font-semibold mb-4">PYME Noticias</h3>
            <p className="text-body-md opacity-80 mb-8">Información, inspiración y recursos esenciales para la comunidad empresarial de Colombia.</p>
            <div className="flex justify-center gap-8 mb-12 label-caps opacity-80">{["Sobre Nosotros","Comunidad","Publicidad","Privacidad","Contacto"].map(l=><span key={l} className="hover:opacity-100 cursor-pointer">{l}</span>)}</div>
            <p className="text-body-md opacity-60">© 2024 PYME Noticias. Seguir Creciendo. — Creado por Creategia Comunicaciones</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
