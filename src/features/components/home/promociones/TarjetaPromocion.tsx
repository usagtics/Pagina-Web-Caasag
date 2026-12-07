import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import type { Promocion } from "@/data/promocionesData";

interface TarjetaPromocionProps {
  promocion: Promocion;
}

export function TarjetaPromocion({ promocion }: TarjetaPromocionProps) {
  const {
    etiqueta,
    titulo,
    descripcion,
    imagen,
    alt,
    meta,
    textoBoton,
    href,
    oscuro,
  } = promocion;

  const esProximamente =
    href === "#" || textoBoton.toLowerCase().includes("proximamente");

  if (esProximamente) {
    return (
      <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-azul-950 border border-azul-900 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] md:flex-row md:items-center">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

        <div className="relative flex w-full items-center justify-center p-10 md:w-2/5 md:p-12">
          <div className="absolute inset-0 bg-gradient-to-r from-institucional-500/10 to-transparent blur-2xl" />
          <div className="relative h-40 w-40 md:h-56 md:w-56 transition-transform duration-700 group-hover:scale-105">
            <Image
              src={imagen}
              alt={alt}
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center p-8 md:p-12 md:pl-0">
          <div className="mb-4 flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-institucional-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-institucional-500"></span>
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-institucional-400">
              {etiqueta}
            </p>
          </div>

          <h3 className="mb-4 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            {titulo}
          </h3>

          <p className="mb-6 max-w-xl text-sm leading-relaxed text-azul-100 sm:text-base">
            {descripcion}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-azul-300">
              {meta}
            </p>

            <div className="inline-flex w-fit cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
              <Lock className="h-3.5 w-3.5 text-institucional-500" />
              {textoBoton}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col md:flex-row overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-lg ${
        oscuro
          ? "bg-azul-950 text-white border-azul-900 hover:border-institucional-500/50"
          : "bg-slate-50 text-azul-950 border-neutral-200"
      }`}
    >
      <div className="w-full md:w-80 lg:w-96 shrink-0 relative bg-neutral-200 dark:bg-azul-900 flex items-center justify-center overflow-hidden">
        <Image
          src={imagen}
          alt={alt}
          width={800}
          height={800}
          sizes="(max-width: 768px) 100vw, 384px"
          className="w-full h-full object-cover block transition-transform duration-700 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
        <p
          className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
            oscuro ? "text-institucional-400" : "text-institucional-600"
          }`}
        >
          {etiqueta}
        </p>

        <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-3">
          {titulo}
        </h3>

        <p
          className={`text-sm leading-relaxed mb-4 ${
            oscuro ? "text-azul-100" : "text-neutral-600"
          }`}
        >
          {descripcion}
        </p>

        <p
          className={`text-xs font-medium mb-6 ${
            oscuro ? "text-azul-200" : "text-neutral-500"
          }`}
        >
          {meta}
        </p>

        <Link
          href={href}
          className={`group inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors ${
            oscuro
              ? "bg-institucional-500 text-azul-950 hover:bg-white"
              : "bg-azul-950 text-white hover:bg-institucional-500 hover:text-azul-950"
          }`}
        >
          {textoBoton}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
