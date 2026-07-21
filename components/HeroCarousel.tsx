"use client";

import { useState } from "react";
import Link from "next/link";

type Slide = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  image_url: string | null;
};

export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  if (slides.length === 0) return null;

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
  const slide = slides[index];

  return (
    <div className="relative w-full aspect-[16/7] bg-ink-black overflow-hidden group">
      <Link href={`/articulo/${slide.slug}`} className="block w-full h-full">
        {slide.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={slide.image_url}
            alt={slide.title}
            className="w-full h-full object-cover opacity-70"
          />
        ) : (
          <div className="w-full h-full bg-ink-black" />
        )}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          {slide.category && (
            <span className="bg-editorial-red inline-block px-3 py-1 mb-3 self-start">
              <span className="text-white label-caps">{slide.category}</span>
            </span>
          )}
          <h2 className="text-white font-serif font-bold text-headline-lg md:text-display-xl-mobile max-w-2xl">
            {slide.title}
          </h2>
        </div>
      </Link>

      <button
        onClick={prev}
        aria-label="Anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 text-white hover:bg-editorial-red transition-colors"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Siguiente"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 text-white hover:bg-editorial-red transition-colors"
      >
        ›
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === index ? "bg-editorial-red" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
