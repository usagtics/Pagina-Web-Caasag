export interface Promocion {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  alt: string;
  meta: string;
  textoBoton: string;
  href: string;
  oscuro?: boolean;
}

export const promocionesDestacadas: Promocion[] = [
  {
    id: "asamblea-2027",
    etiqueta: "Próximo Evento",
    titulo: "6ta Reunión y Asamblea Oficial 2027",
    descripcion:
      "Estamos preparando un encuentro histórico para nuestra comunidad educativa. Muy pronto compartiremos todos los detalles.",
    imagen: "/caasag1.png",
    alt: "Próxima Asamblea CAASAG 2027",
    meta: "Fecha por confirmar",
    textoBoton: "Próximamente",
    href: "#",
    oscuro: true,
  },
];
