import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { galleryScreens } from "@/data/galleryData";

/**
 * Aceita tanto o ID puro quanto uma URL colada inteira e devolve só o ID.
 * Formatos suportados:
 *   - "EUpdLaHm1Ng"
 *   - "https://www.youtube.com/watch?v=EUpdLaHm1Ng&t=10s"
 *   - "https://youtu.be/EUpdLaHm1Ng"
 *   - "https://www.youtube.com/embed/EUpdLaHm1Ng"
 */
const extractYouTubeId = (value: string): string => {
  const trimmed = value.trim();
  // Já parece ser só o ID (sem barra nem parâmetros).
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /[?&]v=([\w-]{11})/, // watch?v=ID
    /youtu\.be\/([\w-]{11})/, // youtu.be/ID
    /\/embed\/([\w-]{11})/, // /embed/ID
    /\/shorts\/([\w-]{11})/, // /shorts/ID
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match) return match[1];
  }
  return trimmed; // fallback: devolve como veio
};

const Galeria = () => {
  // Tela cujo tutorial está aberto no miniplayer (null = fechado).
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    videoId: string;
  } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <section id="gallery-details" className="bg-muted/30 pb-20 pt-28">
        <div className="container mx-auto px-4">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="mb-12 animate-fade-in-up text-center">
            <h1 className="mb-4 text-4xl font-bold text-primary">Telas do Aplicativo</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Conheça em detalhes cada tela do Papuguinho e como suas funções auxiliam
              no dia a dia da comunicação alternativa e aumentativa.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {galleryScreens.map((screen, index) => (
              <Card
                key={screen.title}
                className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex aspect-video items-center justify-center bg-background p-4 overflow-hidden">
                  <img
                    src={screen.image}
                    alt={screen.title}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="mb-2 text-center text-lg font-semibold text-foreground">
                    {screen.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {screen.description}
                  </p>

                  {screen.features && screen.features.length > 0 && (
                    <div className="mt-4 border-t pt-3">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                        Principais funções:
                      </h3>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {screen.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-primary font-bold">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {screen.videoId && (
                    <div className="mt-4">
                      <Button
                        type="button"
                        size="sm"
                        className="w-full gap-2"
                        onClick={() =>
                          setActiveVideo({
                            title: screen.title,
                            videoId: screen.videoId as string,
                          })
                        }
                      >
                        <Play className="h-4 w-4" />
                        Ver tutorial
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
          </div>
        </div>
      </section>

      {/* Miniplayer: abre o tutorial da tela selecionada */}
      <Dialog
        open={activeVideo !== null}
        onOpenChange={(open) => !open && setActiveVideo(null)}
      >
        <DialogContent className="max-w-2xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-left text-primary">
              {activeVideo?.title}
            </DialogTitle>
          </DialogHeader>
          {activeVideo && (
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                key={activeVideo.videoId}
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${extractYouTubeId(
                  activeVideo.videoId,
                )}?rel=0&autoplay=1`}
                title={`Tutorial: ${activeVideo.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
};

export default Galeria;
