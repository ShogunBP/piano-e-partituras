import depoimentosImage from "@/assets/depoimentos-new.webp";

// Importar todas as imagens da pasta chats automaticamente
const chatImagesModules = import.meta.glob<{ default: string }>('@/assets/chats/*.webp', { 
  eager: true
});

// Converter para array e separar por nome
const allChats = Object.entries(chatImagesModules).map(([path, module]) => ({
  path: (module as { default: string }).default,
  name: path.split('/').pop()?.replace('.webp', '') || ''
}));

// Separar imagens com "L" no nome (linha 3) e sem "L" (linhas 1 e 2)
const imagesWithL = allChats.filter(img => img.name.includes('L')).map(img => img.path);
const imagesWithoutL = allChats.filter(img => !img.name.includes('L')).map(img => img.path);

// Dividir as imagens sem L em 2 linhas
const line1 = imagesWithoutL.slice(0, Math.ceil(imagesWithoutL.length / 2));
const line2 = imagesWithoutL.slice(Math.ceil(imagesWithoutL.length / 2)).reverse(); // Invertida para animação reversa
const line3 = imagesWithL; // Imagens com L na terceira linha

// Duplicar para criar efeito infinito
const createInfiniteLine = (images: string[]) => [...images, ...images];

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Músicos que já estão tocando com o Kit
          </h2>
        </div>

        {/* Versão Desktop - Imagem grande */}
        <div className="max-w-4xl mx-auto hidden md:block">
          <div className="hover-lift">
            <img
              src={depoimentosImage}
              alt="Depoimentos de clientes satisfeitos sobre o Kit Partituras e Playbacks"
              className="w-full"
              loading="lazy"
              width="1200"
              height="800"
              decoding="async"
              fetchPriority="low"
            />
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-6">
            Trechos de feedbacks reais de clientes
          </p>
          
          <p className="text-center text-muted-foreground mt-4 max-w-2xl mx-auto">
            Feito para pianistas acompanhadores que precisam de repertório certeiro e profissional
          </p>
        </div>

        {/* Versão Mobile - Carrossel com 3 linhas */}
        <div className="md:hidden space-y-4">
          {/* Linha 1 - Esquerda para direita */}
          <div className="carousel-container">
            <div className="carousel-line carousel-line-1">
              {createInfiniteLine(line1).map((img, idx) => (
                <img
                  key={`line1-${idx}`}
                  src={img}
                  alt={`Depoimento ${idx + 1}`}
                  className="h-48 object-contain flex-shrink-0"
                  loading="lazy"
                  width="192"
                  height="192"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          {/* Linha 2 - Direita para esquerda (reversa) */}
          <div className="carousel-container">
            <div className="carousel-line carousel-line-2">
              {createInfiniteLine(line2).map((img, idx) => (
                <img
                  key={`line2-${idx}`}
                  src={img}
                  alt={`Depoimento ${idx + 7}`}
                  className="h-48 object-contain flex-shrink-0"
                  loading="lazy"
                  width="192"
                  height="192"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          {/* Linha 3 - Esquerda para direita (imagens com L - maior) */}
          <div className="carousel-container">
            <div className="carousel-line carousel-line-3">
              {createInfiniteLine(line3).map((img, idx) => (
                <img
                  key={`line3-${idx}`}
                  src={img}
                  alt={`Depoimento ${idx + 1}`}
                  className="h-80 object-contain flex-shrink-0"
                  loading="lazy"
                  width="320"
                  height="320"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Trechos de feedbacks reais de clientes
          </p>
          
          <p className="text-center text-muted-foreground mt-4 max-w-2xl mx-auto">
            Feito para pianistas acompanhadores que precisam de repertório certeiro e profissional
          </p>
        </div>
      </div>
    </section>
  );
};
