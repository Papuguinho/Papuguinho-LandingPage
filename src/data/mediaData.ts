/**
 * Dados das emissoras e veículos de mídia que cobriram o Papuguinho.
 *
 * Como adicionar uma nova logo:
 *   1. Coloque o arquivo (SVG, PNG ou WEBP) em src/assets/media/
 *   2. Importe-o aqui
 *   3. Adicione um objeto no array abaixo.
 */

import cnpqImage       from "@/assets/media/cnpq.svg";
import correioImage    from "@/assets/media/correio-do-povo.webp";
import diarioPcdImage  from "@/assets/media/diario-pcd.webp";
import g1Image         from "@/assets/media/g1.svg";
import itatiaiaImage   from "@/assets/media/itatiaia.svg";
import jornalNacionalImage from "@/assets/media/jornal nacional.svg";
import mctiImage       from "@/assets/media/mcti.svg";
import ministerioImage from "@/assets/media/ministerio-da-educacao.svg";
import oGloboImage     from "@/assets/media/o globo.svg";
import sbtNewsImage    from "@/assets/media/sbt-news.svg";
import theNewsImage    from "@/assets/media/the-news.webp";
import tvBrasilImage   from "@/assets/media/tv-brasil.svg";
import valorImage      from "@/assets/media/valor.svg";

export type MediaOutlet = {
  name: string;
  image: string;
  url: string; // link para a matéria; deixe "" se não tiver
  /**
   * Ajuste fino de tamanho (1 = padrão). Alguns SVGs têm mais ou menos margem
   * interna no viewBox, então o mesmo "height: 100%" os faz parecer maiores ou
   * menores que os outros. Use <1 para encolher e >1 para aumentar.
   */
  scale?: number;
};

export const mediaOutlets: MediaOutlet[] = [
  { name: "SBT News",               image: sbtNewsImage,    url: "https://www.youtube.com/watch?v=SShVwpfj7Oo" },
  { name: "TV Brasil",              image: tvBrasilImage,   url: "https://tvbrasil.ebc.com.br/reporter-brasil/2026/09/novo-aplicativo-facilita-comunicacao-de-criancas-neurodivergentes" },
  { name: "Itatiaia",               image: itatiaiaImage,   url: "https://www.itatiaia.com.br/saude/alunos-criam-aplicativo-gratuito-para-auxiliar-criancas-autistas-a-se-comunicar/" },
  { name: "Ministério da Educação", image: ministerioImage, url: "https://www.gov.br/mec/pt-br/assuntos/noticias/2026/agosto/aplicativo-auxilia-na-comunicacao-de-criancas-neurodivergentes" },
  { name: "Correio do Povo",        image: correioImage,    url: "https://www.correiodopovo.com.br/notícias/ensino/app-auxilia-autistas-e-dificuldades-de-fala-1.1743668" },
  { name: "Diário PcD",             image: diarioPcdImage,  url: "https://diariopcd.com.br/estudantes-criam-o-papuguinho-para-auxiliar-na-comunicacao-de-criancas-neurodivergentes/" },
  { name: "The News",               image: theNewsImage,    url: "https://www.instagram.com/p/DcrucYSCjTl/?jplx=MXVxc2Zna3pudTFrdA==" },
  { name: "G1",                     image: g1Image,         url: "https://g1.globo.com/tecnologia/noticia/2026/12/16/premio-jovem-cientista-2026.ghtml" },
  { name: "O Globo",                image: oGloboImage,     url: "https://oglobo.globo.com/brasil/noticia/2026/12/16/premio-jovem-cientista-anuncia-vencedores-de-edicao-dedicada-a-inteligencia-artificial.ghtml" },
  { name: "Jornal Nacional",        image: jornalNacionalImage, url: "https://g1.globo.com/jornal-nacional/noticia/2026/12/16/premio-jovem-cientista-reconhece-pesquisas-que-usam-inteligencia-artificial-para-resolver-problemas-reais-da-sociedade.ghtml", scale: 0.8 },
  { name: "Valor Econômico",        image: valorImage,      url: "https://valor.globo.com/inovacao/noticia/2026/12/17/premio-jovem-cientista-mulheres-vencem-nas-tres-categorias.ghtml", scale: 0.8 },
  { name: "CNPq",                   image: cnpqImage,       url: "https://www.gov.br/cnpq/pt-br/assuntos/noticias/premios/premio-jovem-cientista-vencedora-na-categoria-ensino-superior-desenvolve-aplicativo-com-ia-que-ajuda-criancas-com-transtorno-do-espectro-autista", scale: 2 },
  { name: "MCTI",                   image: mctiImage,       url: "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/noticias/2026/12/mulheres-vencem-as-tres-categorias-do-premio-jovem-cientista-2026-com-pesquisas-em-inteligencia-artificial" },
];
