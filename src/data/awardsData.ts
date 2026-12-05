import premioModernaImage from "@/assets/awards/premioModernaImage.webp";
import premioDireitosHumanosImage from "@/assets/awards/premioDireitosHumanosImage.webp";
import premioReditecImage from "@/assets/awards/premioReditectImage.webp";

export type Award = {
  title: string;
  image: string;
  description: string;
  /** URL da página oficial do prêmio. Deixe vazio/omita para esconder o botão "Confira". */
  url?: string;
};

export const awards: Award[] = [
  {
    title: "Prêmio Boas Práticas na Escola",
    image: premioModernaImage,
    description:
      "Promovido pela Editora Moderna, reconhece, valoriza e dá visibilidade a práticas pedagógicas inovadoras e inclusivas desenvolvidas por professores e coordenadores pedagógicos das redes públicas de ensino de todo o Brasil.",
    url: "https://boaspraticasnaescola.com.br/vencedores", // TODO: colar aqui a URL do Prêmio Boas Práticas na Escola
  },
  {
    title: "Prêmio de Incentivo à Pesquisa em Direitos Humanos",
    image: premioDireitosHumanosImage,
    description:
      "O Papuguinho foi contemplado com uma menção honrosa nessa iniciativa do MDHC em parceria com o CNPq, que reconhece pesquisas voltadas à promoção e defesa dos direitos humanos no Brasil.",
    url: "https://www.gov.br/cnpq/pt-br/acesso-a-informacao/acoes-e-programas/premios/premio-de-incentivo-a-pesquisa-em-direitos-humanos-premio-pesquisa-dh", // TODO: colar aqui a URL do Prêmio de Incentivo à Pesquisa em Direitos Humanos
  },
  {
    title: "Reditec",
    image: premioReditecImage,
    description:
      "A premiação Experiências Exitosas da Reditec, promovida pelo Conif e pelo MEC, reconhece práticas de gestão, ensino, pesquisa e extensão da Rede Federal.",
    url: "https://2026.reditec.org.br", // TODO: colar aqui a URL da Reditec
  },
];