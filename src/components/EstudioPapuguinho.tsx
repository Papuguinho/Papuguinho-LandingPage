import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Printer,
  RefreshCw,
  ExternalLink,
} from "lucide-react";

// Descomente quando a logo estiver em src/assets/estudio/logo-estudio-papuguinho.webp:
import estudioLogo from "@/assets/estudio/logo-estudio-papuguinho.webp";

const features = [
  {
    icon: Sparkles,
    title: "Geração por IA",
    description:
      "Descreva o tema em linguagem livre — a IA monta a prancha com pictogramas ARASAAC usando busca léxica e semântica combinadas.",
    color: "primary",
  },
  {
    icon: RefreshCw,
    title: "Sincronização com o Papuguinho",
    description:
      "Pranchas criadas no Estúdio aparecem no app Papuguinho, e pranchas criadas no app aparecem no Estúdio. Crie onde quiser, use em qualquer lugar.",
    color: "accent",
  },
  {
    icon: Printer,
    title: "Edição e Impressão",
    description:
      "Edite a prancha gerada e imprima em A4 ou exporte como PDF em segundos.",
    color: "secondary",
  },
];

const EstudioPapuguinho = () => {
  return (
    <section className="py-20 bg-background" id="estudio">
      <div className="container mx-auto px-4">

        {/* Layout principal: logo grande à esquerda, texto à direita */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center mb-20">

          {/* Lado esquerdo — logo */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Halo decorativo igual ao do Hero */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
              />

              <img
                src={estudioLogo}
                alt="Logo do Estúdio Papuguinho"
                width="500"
                height="811"
                className="relative h-64 w-auto drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Lado direito — texto e CTA */}
          <div className="space-y-6">

            <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Estúdio Papuguinho
            </h2>

            <p className="text-lg text-muted-foreground">
              Gerador de pranchas de CAA por IA, em português do Brasil.
              Descreva um tema — a IA monta a prancha com pictogramas ARASAAC,
              pronta para editar, imprimir em A4 ou usar como comunicador
              de tela com síntese de voz.
            </p>

            <p className="text-muted-foreground">
              O Estúdio compartilha o login do app Papuguinho. Se você já tem
              conta, pode entrar sem criar uma nova.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <a
                  href="https://estudio.papuguinho.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Abrir o Estúdio
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Grid de funcionalidades */}
        <div className="space-y-10">
          <div className="text-center space-y-3">
            <h3 className="text-2xl font-bold text-foreground md:text-3xl">
              O que o Estúdio oferece
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para criar, editar e usar pranchas de CAA.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="p-6 space-y-4 border-2 hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-${feature.color}/10 flex items-center justify-center`}
                  >
                    <Icon className={`w-7 h-7 text-${feature.color}`} />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default EstudioPapuguinho;
