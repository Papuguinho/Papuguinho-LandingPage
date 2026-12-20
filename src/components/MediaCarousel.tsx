/**
 * MediaCarousel
 *
 * Esteira contínua (marquee) de logos de emissoras/mídias.
 *
 * Loop sem espaço vazio no fim:
 *   - Repetimos a lista várias vezes (COPIES) para o trilho ficar bem mais
 *     largo que a tela — assim nunca há um instante mostrando "vazio" à direita
 *     quando o ciclo reinicia (que era o problema em telas largas).
 *   - A animação desloca o trilho em exatamente UMA cópia: translateX de 0 a
 *     -(100% / COPIES). Como todas as cópias são idênticas, ao fim desse
 *     deslocamento a tela é igual ao início e o reinício é imperceptível.
 *
 * - Logos em escala de cinza; coloridas no hover (classes no index.css).
 * - Pausa quando o ponteiro está sobre o trilho.
 * - Velocidade ~60 px/s, constante.
 * - Desaparece silenciosamente se o array estiver vazio.
 */

import { mediaOutlets } from "@/data/mediaData";

const COPIES = 4; // nº de repetições da lista (enche telas largas com folga)
const PX_POR_LOGO = 176; // só para estimar a duração (velocidade), não a posição
const PX_POR_SEGUNDO = 90; // velocidade do deslize (↑ = mais rápido)

const MediaCarousel = () => {
  if (mediaOutlets.length === 0) return null;

  const items = Array.from({ length: COPIES }).flatMap(() => mediaOutlets);

  // Duração de UMA cópia passando (mantém ~60 px/s). Não afeta o alinhamento
  // do loop — este é garantido pelo -(100%/COPIES) no CSS.
  const duracaoSegundos = (mediaOutlets.length * PX_POR_LOGO) / PX_POR_SEGUNDO;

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

      <div className="media-marquee overflow-hidden select-none">
        <div
          className="media-marquee-track flex w-max items-center"
          style={
            {
              "--marquee-duration": `${duracaoSegundos}s`,
              "--marquee-copies": COPIES,
            } as React.CSSProperties
          }
        >
          {items.map((outlet, i) => {
            const isDup = i >= mediaOutlets.length;
            const isLink = outlet.url !== "";
            const Tag = isLink ? "a" : "div";
            const extraProps = isLink
              ? { href: outlet.url, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Tag
                key={`${outlet.name}-${i}`}
                {...extraProps}
                aria-hidden={isDup || undefined}
                tabIndex={isDup ? -1 : undefined}
                aria-label={
                  !isDup && isLink
                    ? `Cobertura do Papuguinho: ${outlet.name}`
                    : undefined
                }
                className="media-logo-item mr-12 flex h-12 shrink-0 items-center justify-center sm:h-14"
              >
                <img
                  src={outlet.image}
                  alt={isDup ? "" : outlet.name}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="media-logo object-contain"
                  style={
                    outlet.scale
                      ? { transform: `scale(${outlet.scale})` }
                      : undefined
                  }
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
