import { Card } from "@/components/ui/card";
import featuresImage from "@/assets/features-papuguinho.webp";

const Features = () => {
  return (
    <section className="py-20 bg-muted/30" id="features">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">

          {/* Lado esquerdo — imagem */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
              />

              <img
                src={featuresImage}
                alt="Apresentação do Papuguinho"
                width="759"
                height="630"
                className="relative w-full max-w-md drop-shadow-2xl -scale-x-100"
              />
            </div>
          </div>

          {/* Lado direito — por que o nome Papuguinho */}
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Por que o nome Papuguinho?
              </h2>
              <p className="text-lg text-muted-foreground">
                Assim como um papagaio que reproduz sons, o Papuguinho dá voz às crianças,
                repetindo as palavras que elas escolhem através dos ícones. É um companheiro
                fiel que ajuda na expressão e na comunicação do dia a dia.
              </p>
            </div>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default Features;