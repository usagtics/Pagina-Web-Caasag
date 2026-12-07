"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { AnimacionEntrada } from "@/features/ui/AnimacionEntrada";

export function DestacadoAsamblea() {
  return (
    <section className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimacionEntrada
            direccion="izquierda"
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-900 shadow-sm">
              <video
                src="/asamblea5/quinta-asamblea2.mp4"
                controls
                poster="/asamblea5/quinta-asamblea7.jpg"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 left-6 bg-institucional-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              Asamblea 2026
            </div>
          </AnimacionEntrada>

          <AnimacionEntrada
            direccion="derecha"
            retraso={0.2}
            className="lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500">
              <span className="h-px w-8 bg-institucional-500"></span>
              Lo más reciente
            </div>

            <h2 className="mb-5 text-3xl font-black leading-tight text-azul-950 sm:text-4xl">
              Quinta Reunión y Asamblea Oficial CAASAG
            </h2>

            <p className="mb-6 text-base leading-relaxed text-gray-600">
              En la hermosa ciudad de León, Guanajuato, celebramos un encuentro
              que reafirma nuestro compromiso con la excelencia educativa.
              Durante la jornada se desarrollaron ponencias, acuerdos
              estratégicos y líneas de trabajo rumbo al 2027.
            </p>

            <div className="mb-8 flex flex-col gap-3 text-sm font-medium text-gray-700">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-institucional-500" />
                <span>27 de Noviembre, 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-institucional-500" />
                <span>Corporativo CAASAG, León, Gto.</span>
              </div>
            </div>

            <div className="mb-8 border-t border-gray-200 pt-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Con el respaldo de instituciones aliadas
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0">
                <span className="text-sm font-bold text-azul-950">Google</span>
                <span className="text-sm font-bold text-azul-950">Ceneval</span>
              </div>
            </div>

            <Link
              href="/eventos/quinta-asamblea"
              className="group inline-flex items-center gap-2 border-b-2 border-azul-950 pb-1 text-sm font-bold text-azul-950 transition-colors hover:border-institucional-500 hover:text-institucional-500"
            >
              Leer la nota completa
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </AnimacionEntrada>
        </div>
      </div>
    </section>
  );
}
