"use client";

import Image from "next/image";
import { AnimacionEntrada } from "@/features/ui/AnimacionEntrada";

export function MensajePresidente() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 -translate-x-1/3 -translate-y-1/3 rounded-full bg-institucional-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <AnimacionEntrada
            direccion="izquierda"
            className="relative order-1 flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-md">
              <div className="pointer-events-none absolute -inset-4 rounded-3xl rounded-tr-none border border-institucional-500/30" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl rounded-tr-none bg-neutral-100 shadow-2xl">
                <Image
                  src="/rector.jpeg"
                  alt="Presidente del CAASAG"
                  fill
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-6 -right-6 rounded-r-2xl border-l-4 border-institucional-500 bg-white p-6 shadow-xl sm:-right-10">
                <p className="text-xl font-black tracking-tight text-azul-950">
                  Dr. Edgar Ruben Medina Rivero
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-institucional-600">
                  Presidente del Colegiado
                </p>
              </div>
            </div>
          </AnimacionEntrada>

          <AnimacionEntrada
            direccion="derecha"
            retraso={0.2}
            className="relative order-2 flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="h-px w-12 bg-institucional-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-azul-900">
                Mensaje de la Presidencia
              </span>
            </div>

            <div className="pointer-events-none absolute -left-8 -top-12 select-none font-serif text-9xl leading-none text-neutral-100 opacity-50">
              “
            </div>

            <h2 className="relative z-10 mb-6 text-balance font-serif text-3xl leading-snug text-azul-950 sm:text-4xl lg:text-5xl">
              Que nadie te robe tu{" "}
              <span className="italic text-institucional-500">sueño</span>
            </h2>

            <p className="relative z-10 mb-10 max-w-2xl text-base font-light leading-relaxed text-neutral-500 sm:text-lg">
              Mi compromiso es trabajar de la mano con cada institución aliada
              para fortalecer sus proyectos, inspirar a nuestros estudiantes y
              recordarles siempre que con esfuerzo, pasión y colaboración, no
              hay meta inalcanzable.
            </p>

            <div className="flex items-center gap-5 border-t border-neutral-100 pt-8">
              <div className="relative h-12 w-12 shrink-0">
                <Image
                  src="/caasag-colores.png"
                  alt="Logo CAASAG"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-widest text-azul-950">
                  Colegiado de Alianzas Académicas
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-neutral-400">
                  San Andrés de Guanajuato
                </p>
              </div>
            </div>
          </AnimacionEntrada>
        </div>
      </div>
    </section>
  );
}
