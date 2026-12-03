/**
 * MediaCarousel
 *
 * Carrossel infinito de logos de emissoras/mídias que cobriram o Papuguinho.
 * - Movimento contínuo via CSS animation (sem JS de scroll).
 * - Velocidade constante independente da quantidade de logos.
 * - Logos em escala de cinza; ao passar o mouse ficam no verde do tema.
 * - Pausa quando o mouse está sobre o trilho.
 * - Desaparece silenciosamente se o array estiver vazio.
 * - Respeita prefers-reduced-motion.
 */

import { mediaOutlets } from "@/data/mediaData";

const MediaCarousel = () => {
  if (mediaOutlets.length === 0) return null;

  const items = [...mediaOutlets, ...mediaOutlets];

  return (
    <section
      aria-label="Cobertura na mídia"
      className="media-carousel-section overflow-hidden border-y border-border bg-muted/20 py-10"
    >
      <div className="container mx-auto mb-6 px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Destaque na mídia
        </p>
      </div>

      <div
        className="media-track-wrapper flex select-none"
        style={{ "--items": mediaOutlets.length } as React.CSSProperties}
      >
        <div className="media-track flex shrink-0 items-center gap-12 px-6">
          {items.map((outlet, i) => {
            const isLink = outlet.url !== "";
            const Tag = isLink ? "a" : "div";
            const extraProps = isLink
              ? { href: outlet.url, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Tag
                key={`${outlet.name}-${i}`}
                {...extraProps}
                aria-label={isLink ? `Cobertura do Papuguinho: ${outlet.name}` : undefined}
                className="media-logo-item flex h-12 w-32 shrink-0 items-center justify-center sm:h-14 sm:w-36"
              >
                <img
                  src={outlet.image}
                  alt={outlet.name}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="media-logo max-h-full max-w-full object-contain"
                />
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MediaCarousel;
