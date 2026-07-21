import Link from "next/link";

const NAV = [
  { label: "Inicio", href: "/" },
  { label: "Noticias", href: "/noticias" },
  { label: "Especiales", href: "/especiales" },
  { label: "Opinión", href: "/opinion" },
  { label: "Multimedia", href: "/multimedia" },
];

export default function Header({ active }: { active?: string }) {
  return (
    <header className="bg-paper-cream sticky top-0 z-50">
      <div className="max-w-content mx-auto px-grid-margin py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="bg-editorial-red text-white w-9 h-9 flex items-center justify-center font-serif font-bold text-xl rounded-sm">
            P
          </span>
          <span className="font-serif font-bold text-headline-md leading-none">
            PYME
            <br />
            <span className="text-editorial-red">NOTICIAS</span>
          </span>
        </Link>
        <Link
          href="/cuenta"
          className="flex items-center gap-2 text-on-surface-variant hover:text-editorial-red transition-colors label-caps"
        >
          <span className="w-8 h-8 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center">
            👤
          </span>
          <span className="hidden sm:inline">Iniciar sesión</span>
        </Link>
      </div>
      <nav className="bg-nav-maroon">
        <div className="max-w-content mx-auto px-grid-margin flex items-center justify-between">
          <div className="flex overflow-x-auto">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap px-5 py-3 label-caps text-white transition-colors ${
                  active === n.href
                    ? "bg-editorial-red"
                    : "hover:bg-white/10"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </div>
          <Link
            href="/buscar"
            aria-label="Buscar"
            className="px-4 py-3 text-white hover:text-editorial-red transition-colors"
          >
            🔍
          </Link>
        </div>
      </nav>
    </header>
  );
}
