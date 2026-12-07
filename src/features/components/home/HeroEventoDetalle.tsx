"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimacionEntrada } from "@/features/ui/AnimacionEntrada";

interface HeroEventoDetalleProps {
  imagen: string;
  titulo: string;
  categoria: string;
  fecha: string;
}

export function HeroEventoDetalle({
  imagen,
  titulo,
  categoria,
  fecha,
}: HeroEventoDetalleProps) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden pt-32 pb-40 sm:min-h-[70vh]"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <div className="absolute inset-0">
          <Image
            src={imagen}
            alt="fondo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center blur-2xl opacity-30"
          />
        </div>

        <div className="absolute inset-0 z-0">
          <Image
            src={imagen}
            alt={titulo}
            fill
            priority
            sizes="100vw"
            className="object-contain object-center"
          />
        </div>

        <div className="absolute inset-0 z-10 bg-gradient-to-t from-azul-950 via-azul-950/60 to-transparent pointer-events-none" />
      </motion.div>

      <div className="relative z-20 mt-auto flex w-full max-w-5xl flex-col items-center px-4 text-center">
        <AnimacionEntrada direccion="arriba" alCargar>
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-institucional-400" />
              {categoria}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-md">
              {fecha}
            </span>
          </div>
        </AnimacionEntrada>

        <AnimacionEntrada direccion="arriba" retraso={0.2} alCargar>
          <h1 className="max-w-4xl text-4xl font-black leading-[1.1] tracking-tight text-white drop-shadow-2xl sm:text-6xl lg:text-7xl">
            {titulo}
          </h1>
        </AnimacionEntrada>
      </div>
    </section>
  );
}
