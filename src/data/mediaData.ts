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
  { name: "SBT News",               image: sbtNewsImage,    url: "https://www.youtube.com/watch?v=SShVwpfj7Oo" },
  { name: "TV Brasil",              image: tvBrasilImage,   url: "https://tvbrasil.ebc.com.br/reporter-brasil/2026/09/novo-aplicativo-facilita-comunicacao-de-criancas-neurodivergentes" },
  { name: "Itatiaia",               image: itatiaiaImage,   url: "https://www.itatiaia.com.br/saude/alunos-criam-aplicativo-gratuito-para-auxiliar-criancas-autistas-a-se-comunicar/" },
  { name: "Ministério da Educação", image: ministerioImage, url: "https://www.gov.br/mec/pt-br/assuntos/noticias/2026/agosto/aplicativo-auxilia-na-comunicacao-de-criancas-neurodivergentes" },
  { name: "Correio do Povo",        image: correioImage,    url: "https://www.correiodopovo.com.br/notícias/ensino/app-auxilia-autistas-e-dificuldades-de-fala-1.1743668" },
  { name: "Diário PcD",             image: diarioPcdImage,  url: "https://diariopcd.com.br/estudantes-criam-o-papuguinho-para-auxiliar-na-comunicacao-de-criancas-neurodivergentes/" },
  { name: "The News",               image: theNewsImage,    url: "https://www.instagram.com/p/DcrucYSCjTl/?jplx=MXVxc2Zna3pudTFrdA==" },
];
