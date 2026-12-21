import premioModernaImage from "@/assets/awards/premioModernaImage.webp";
import premioDireitosHumanosImage from "@/assets/awards/premioDireitosHumanosImage.webp";
import premioReditecImage from "@/assets/awards/premioReditectImage.webp";
import premioJovemCientistaImage from "@/assets/awards/premio-jovem-cientista2026.webp";

export type Award = {
  title: string;
  image: string;
  description: string;
  /** URL da página oficial do prêmio. Deixe vazio/omita para esconder o botão "Confira". */
  url?: string;
};

/**
 * Prêmio Jovem Cientista.
 *
 * TODO (preencher):
 *   - description: texto do card.
 *   - url: link da matéria/página oficial (ou deixe "" para esconder o botão).
 */
const premioJovemCientista: Award = {
  title: "Prêmio Jovem Cientista",
  image: premioJovemCientistaImage,
  description: "O Prêmio Jovem Cientista é uma premiação brasileira de pesquisa científica criada em 1994, promovida pelo CNPq em parceria com a Fundação Roberto Marinho. ⁠ Na 32ª edição (2026), com o tema 'Inteligência Artificial para o Bem Comum' a nossa cofundadora Manuela Antonelli, orientada pelo nosso professor Tardelli Stekel, recebeu o primeiro lugar na categoria Ensino Superior com o Gemmuguinho, o modelo de IA do Estúdio Papuguinho",
  url: "https://www.frm.org.br/conteudo/educacao-basica/noticia/vencedores-da-32a-edicao-do-premio-jovem-cientista-contam-como",
};

const premioModerna: Award = {
  title: "Prêmio Boas Práticas na Escola",
  image: premioModernaImage,
  description:
    "Promovido pela Editora Moderna, reconhece, valoriza e dá visibilidade a práticas pedagógicas inovadoras e inclusivas desenvolvidas por professores e coordenadores pedagógicos das redes públicas de ensino de todo o Brasil. Em 2026, Papuguinho ficou em 1º lugar na categoria: 'Anos Finais do Ensino Fundamental, Ensino Médio e Turmas regulares e de EJA'",
  url: "https://boaspraticasnaescola.com.br/vencedores",
};

const premioDireitosHumanos: Award = {
  title: "Prêmio de Incentivo à Pesquisa em Direitos Humanos",
  image: premioDireitosHumanosImage,
  description:
    "O Papuguinho foi contemplado com uma menção honrosa nessa iniciativa do Miniestério dos Direitos Humanos e Cidadania em parceria com o CNPq, que reconhece pesquisas voltadas à promoção e defesa dos direitos humanos no Brasil.",
  url: "https://www.gov.br/cnpq/pt-br/acesso-a-informacao/acoes-e-programas/premios/premio-de-incentivo-a-pesquisa-em-direitos-humanos-premio-pesquisa-dh",
};

const premioReditec: Award = {
  title: "Reditec",
  image: premioReditecImage,
  description:
    "A premiação Experiências Exitosas da Reditec, promovida pelo Conif e pelo MEC, reconhece práticas de gestão, ensino, pesquisa e extensão da Rede Federal. Em 2026 o Papuguinho foi contemplado com o reconhecimento perante a premiação",
  url: "https://2026.reditec.org.br",
};

/**
 * Cards exibidos na HOME (componente Awards). São três, com o Jovem Cientista
 * no meio. A Reditec NÃO entra aqui — aparece só na página /premios.
 */
export const homeAwards: Award[] = [
  premioModerna,
  premioJovemCientista,
  premioDireitosHumanos,
];

/**
 * Todos os prêmios, exibidos na página /premios (inclui a Reditec).
 */
export const awards: Award[] = [
  premioModerna,
  premioJovemCientista,
  premioDireitosHumanos,
  premioReditec,
];
