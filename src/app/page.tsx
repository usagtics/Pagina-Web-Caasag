import {
  Hero,
  Aliados,
  Promociones,
  MisionVision,
  Nosotros,
  Pilares,
  DestacadoAsamblea,
  Noticias,
  CINTA,
  Testimonios,
} from "@/features";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Aliados />
      <MisionVision />
      <div className="relative overflow-hidden bg-azul-50">
        <Nosotros />
      </div>
      <Pilares />
      <DestacadoAsamblea />
      <Promociones />
      <Noticias />
      <CINTA />
      <Testimonios />
    </>
  );
}
