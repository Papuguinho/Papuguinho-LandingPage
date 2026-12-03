/**
 * Dados das emissoras e veículos de mídia que cobriram o Papuguinho.
 *
 * Como adicionar uma nova logo:
 *   1. Coloque o arquivo (SVG, PNG ou WEBP) em src/assets/media/
 *   2. Importe-o aqui
 *   3. Adicione um objeto no array abaixo.
 */

import correioImage    from "@/assets/media/correio-do-povo.webp";
import diarioPcdImage  from "@/assets/media/diario-pcd.webp";
import itatiaiaImage   from "@/assets/media/itatiaia.svg";
import ministerioImage from "@/assets/media/ministerio-da-educacao.svg";
import sbtNewsImage    from "@/assets/media/sbt-news.svg";
import theNewsImage    from "@/assets/media/the-news.webp";
import tvBrasilImage   from "@/assets/media/tv-brasil.svg";

export type MediaOutlet = {
  name: string;
  image: string;
  url: string; // link para a matéria; deixe "" se não tiver
};

export const mediaOutlets: MediaOutlet[] = [
  { name: "SBT News",               image: sbtNewsImage,    url: "" },
  { name: "TV Brasil",              image: tvBrasilImage,   url: "" },
  { name: "Itatiaia",               image: itatiaiaImage,   url: "" },
  { name: "Ministério da Educação", image: ministerioImage, url: "" },
  { name: "Correio do Povo",        image: correioImage,    url: "" },
  { name: "Diário PcD",             image: diarioPcdImage,  url: "" },
  { name: "The News",               image: theNewsImage,    url: "" },
];
