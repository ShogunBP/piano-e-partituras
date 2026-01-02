import { Button } from "@/components/ui/button";
import produtorImage from "@/assets/produtor.webp";

export const Producer = () => {
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5511985095005&text=Ol%C3%A1%2C+tenho+interesse+no+Kit+Partituras+%2B+Playbacks.&type=phone_number&app_absent=0";

  return (
    <section id="produtor" className="py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Conheça o Produtor
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Image */}
            <div className="mx-auto md:mx-0">
              <div className="rounded-xl overflow-hidden border border-primary/20 shadow-blue hover-lift w-full">
                <img
                  src={produtorImage}
                  alt="Guilherme Vieira - Pianista e Produtor Musical tocando piano"
                  className="w-full h-auto"
                  loading="lazy"
                  width="500"
                  height="667"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-6">
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Guilherme Vieira</strong> é pianista e produtor musical com mais de 15 anos de experiência em casamentos e eventos. Ao longo da carreira, acompanhou cantores e instrumentistas, produziu arranjos para grupos e orquestras e se especializou em Piano Acompanhamento.
                </p>
                
                <p>
                  Desde 2016, passou a produzir playbacks e partituras sob encomenda, ajudando cantores e músicos que precisavam de materiais de alta qualidade.
                </p>
                
                <p>
                  Para criar este Kit Playbacks + Partituras, reuniu as músicas mais tocadas em casamentos e eventos, usando alguns dos melhores samples de piano do mundo (The Gentleman, The Giant, Alicia Keys). Cada partitura é revisada individualmente e feita para ser usada junto ao playback.
                </p>
                
                <p>
                  Hoje, Guilherme é referência nacional em Piano Acompanhamento, com seus materiais sendo utilizados por músicos profissionais no Brasil e no exterior.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
