import cadastroImage from "@/assets/gallery/cadastro.webp";
import pranchaPrincipalImage from "@/assets/gallery/pranchaPrincipal.webp";
import pranchasTematicasImage from "@/assets/gallery/pranchasTematicas.webp";
import historicoImage from "@/assets/gallery/historico.webp";
import rotinasImage from "@/assets/gallery/rotinas.webp";
import ModoInfantil from "@/assets/gallery/ModoInfantil.webp";
import personalizacaoPranchasImage from "@/assets/gallery/personalizacaoPranchas.webp";
import tamanhoImagensImage from "@/assets/gallery/tamanhoImagens.webp";

export type ScreenItem = {
  id?: string;
  title: string;
  description: string;
  image: string;
  features?: string[];
  /**
   * ID do vídeo de tutorial no YouTube (vídeo "Não listado").
   * É só a parte final do link, NÃO a URL inteira.
   * Ex.: para https://youtu.be/dQw4w9WgXcQ  ->  videoId: "dQw4w9WgXcQ"
   * Deixe vazio/omita para esconder o botão "Ver tutorial".
   */
  videoId?: string;
};

export const galleryScreens: ScreenItem[] = [
  {
    id: "prancha-principal",
    title: "Prancha Geral",
    description:
      "A tela principal de comunicação do Papuguinho, reunindo os pictogramas mais frequentes",
    image: pranchaPrincipalImage,
    videoId: "q3711xzCogM", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Grade intuitiva de pictogramas ARASAAC",
      "Síntese de voz com pronúncia clara das palavras",
      "Acesso direto a rotinas e expressões do cotidiano",
    ],
  },
  {
    id: "pranchas-tematicas",
    title: "Pranchas Temáticas",
    description:
      "Organização em categorias temáticas para enriquecer o vocabulário.",
    image: pranchasTematicasImage,
    videoId: "Whht0G1Kn68", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Divisão por categorias (alimentos, ações, lugares)",
      "Possibilidade de criar novos temas personalizados",
      "Total personalização de todos os temas",
    ],
  },
   {
    id: "rotinas",
    title: "Rotinas",
    description:
      "Organização em categorias temáticas para dar previsibilidade ao cotidiano. ",
    image: rotinasImage,
    videoId: "zbDuhqgTUn0", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Divisão por tipos de rotinas",
      "Possibilidade de criar novas rotinas personalizadas",
      "Total personalização de todas as rotinas", 
    ],
  },
    {
    id: "cadastro",
    title: "Tela de Cadastro e Login",
    description:
      "Permite o cadastro e Login rápido e seguro dos usuários, garantindo acesso personalizado às pranchas e configurações do aplicativo.",
    image: cadastroImage,
    videoId: "", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Cadastro simples com e-mail e senha ou por uma conta Google",
      "Segurança e privacidade dos dados salvos na nuvem",
    ],
  },
  {
    id: "historico",
    title: "Histórico de Comunicação",
    description:
      "Registra as frases e pranchas utilizadas recentemente, permitindo repetir expressões com facilidade e acompanhar a evolução do uso do app.",
    image: historicoImage,
    videoId: "1M6TzuYL46U", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Acesso rápido às frases montadas recentemente",
      "Histórico cronológico de comunicações",
      "Agilidade no dia a dia com repetições comuns",
    ],
  },
   {
    id: "modo-infantil",
    title: "Modo Infantil",
    description:
      "Ao ser ativado, esse modo bloqueia a seção de Ajustes e trava a tela do dispositivo no aplicativo.",
    image: ModoInfantil,
    videoId: "Lrffe5md4F4", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Torna o ambiente digital seguro para a criança",
      "Bloqueia notificações",
      "Ao ativar o Modo Infantil o responsável tem certeza de que a criança está dentro do Papuguinho",
    ],
  },
  {
    id: "personalizacao-pranchas",
    title: "Personalização de Pranchas",
    description:
      "Permite adaptar as pranchas às necessidades de cada usuário, ajustando pictogramas, cores e organização dos itens.",
    image: personalizacaoPranchasImage,
    videoId: "Ikj53_v9U9c", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Adicionar, remover e reorganizar pictogramas",
      "Personalizar cores e rótulos de cada item",
      "Pranchas sob medida para cada usuário",
    ],
  },
  {
    id: "tamanho-imagens",
    title: "Tamanho das Imagens",
    description:
      "Ajuste o tamanho dos pictogramas para melhorar a visualização e a acessibilidade conforme a necessidade de cada pessoa.",
    image: tamanhoImagensImage,
    videoId: "vN0OaomT1d0", // TODO: ID do vídeo (YouTube "Não listado")
    features: [
      "Aumentar ou reduzir o tamanho dos pictogramas",
      "Melhora a visualização para diferentes necessidades",
      "Mais conforto e acessibilidade no uso diário",
    ],
  },
  /*
  COMO ADICIONAR UMA NOVA TELA:
  1. Adicione a imagem na pasta 'src/assets/gallery/nomeDaImagem.webp'
  2. Importe-a no topo deste arquivo:
     import novaImagem from "@/assets/gallery/nomeDaImagem.webp";
  3. Adicione o objeto abaixo nesta lista:
  {
    id: "nome-da-tela",
    title: "Nome da Tela",
    description: "Descrição da tela e de sua finalidade.",
    image: novaImagem,
    videoId: "", // TODO: ID do vídeo (YouTube "Não listado"); vazio = sem botão
    features: [
      "Recurso ou função 1",
      "Recurso ou função 2",
    ],
  },
  */
];
