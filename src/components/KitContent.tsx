import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { FileText, Music, Video } from "lucide-react";
import kitPlaybacksImg from "@/assets/kit.webp";
import bookVideoImg from "@/assets/book.webp";
import cruzImg from "@/assets/gospel.webp";
import noel from "@/assets/noel.webp";
import especialNatalImg from "@/assets/natal.webp";
import noivaImg from "@/assets/noiva.webp";
import atualizacoes2026Img from "@/assets/2026-fireworks.webp";

const HOTMART_URL = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";

interface FormatBadgeProps {
  format: "PDF" | "MP3" | "MP4";
  whiteText?: boolean;
}

const FormatBadge = ({ format, whiteText }: FormatBadgeProps) => {
  const icons = {
    PDF: <FileText className="w-3 h-3" />,
    MP3: <Music className="w-3 h-3" />,
    MP4: <Video className="w-3 h-3" />,
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md ${whiteText ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'} text-xs font-semibold smooth-transition hover:scale-105`}>
      {icons[format]}
      {format}
    </span>
  );
};

// Card 1 - Kit Playbacks (Fundo Preto)
const Card1KitPlaybacks = () => {
  return (
    <article
      className="border-2 border-yellow-500/30 rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full"
      style={{ backgroundColor: "#0A0A0A" }}
      aria-label="Kit Playbacks e Partituras com mais de 330 músicas"
    >
      <div className="space-y-4 flex-grow">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" whiteText />
          <FormatBadge format="MP3" whiteText />
        </div>

        <div className="flex justify-center my-4">
          <img src={kitPlaybacksImg} alt="Kit Playbacks" className="h-16 object-contain" width="112" height="27" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>+ de 330 músicas</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>Repertório Premium</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>Escolha o tom que você quer tocar</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>Todas as músicas em vários tons</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>PDF em vários tons</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
            <span>Mp3 em vários tons</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3">
        <p className="text-2xl md:text-3xl font-bold text-center text-white">R$ 397,00 à vista</p>
      </div>
    </article>
  );
};

// Card 2 - Book Vídeo Partituras (Fundo Branco com Moldura)
const Card2BookVideo = () => {
  return (
    <article
      className="border-2 border-black rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full bg-white"
      aria-label="Book Vídeo Partituras com mais de 330 músicas"
    >
      <div className="space-y-4 flex-grow">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" />
          <FormatBadge format="MP3" />
          <FormatBadge format="MP4" />
        </div>

        <div className="flex justify-center my-4">
          <img src={bookVideoImg} alt="Book Vídeo Partituras" className="h-32 object-contain" width="224" height="140" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span className="font-semibold">Book Vídeo Partituras (MP4)</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>+ de 330 músicas</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Repertório premium</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Escolha a música e aperte Play</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3">
        <p className="text-2xl md:text-3xl font-bold text-center text-black">R$ 397,00 à vista</p>
      </div>
    </article>
  );
};

// Card 3 - Coletânea Gospel (Fundo Azul/Roxo com Cruz)
const Card3Gospel = () => {
  return (
    <article
      className="border-2 border-white/30 rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0A54FF 0%, #7B2CBF 100%)" }}
      aria-label="Coletânea Gospel com mais de 80 músicas"
    >

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" whiteText />
          <FormatBadge format="MP3" whiteText />
          <FormatBadge format="MP4" whiteText />
        </div>

        <h3 className="text-2xl md:text-3xl font-bold font-display text-center text-white uppercase">
          GOSPEL
        </h3>
        <p className="text-center text-white/90 text-sm">Adoração e Louvor</p>

        <div className="flex justify-center items-center gap-3 my-4">
          <img src={cruzImg} alt="Playbacks" className="h-20 object-contain" width="65" height="140" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>+ de 80 músicas</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>1 ano de atualizações</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Todos os formatos: PDF, MP3 e MP4</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3">
        <p className="text-2xl md:text-3xl font-bold text-center text-white">R$ 297,00 à vista</p>
      </div>
    </article>
  );
};

// Card 4 - Especial Natal (Fundo Vermelho com Elementos Natalinos)
const Card4Natal = () => {
  return (
    <article
      className="border-2 border-white/30 rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #8B1E1E 0%, #4A0F0F 100%)" }}
      aria-label="Especial de Natal com 25 músicas"
    >
      {/* Elementos natalinos decorativos */}
      <div className="absolute top-2 right-2 text-green-400/30 text-2xl"><img src={especialNatalImg} alt="Decoração natalina" className="h-20 object-contain" width="140" height="140" loading="lazy" decoding="async" /></div>
      <div className="absolute top-4 left-2 text-yellow-300/30 text-xl"><img src={especialNatalImg} alt="Decoração natalina" className="h-20 object-contain" style={{ transform: 'scaleX(-1)' }} width="140" height="140" loading="lazy" decoding="async" /></div>

      <div className="space-y-4 flex-grow relative z-10">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" whiteText />
          <FormatBadge format="MP3" whiteText />
          <FormatBadge format="MP4" whiteText />
        </div>

        <h3 className="text-2xl md:text-3xl font-bold font-display text-center text-white uppercase">
          ESPECIAL NATAL
        </h3>

        <div className="flex justify-center items-center gap-3 my-4">
          <img src={noel} alt="Ícone de Natal" className="h-13 object-contain" width="52" height="52" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>25 músicas</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Todos os formatos: PDF, MP3 e MP4</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-white">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Perfeito para repertório de fim de ano</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3 relative z-10">
        <p className="text-2xl md:text-3xl font-bold text-center text-white">R$ 297,00 à vista</p>
      </div>
    </article>
  );
};

// Card 5 - Entrada da Noiva (Fundo Branco com Moldura)
const Card5Noiva = () => {
  return (
    <article
      className="border-2 border-black rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full bg-white"
      aria-label="Especial Entrada da Noiva"
    >
      <div className="space-y-4 flex-grow">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" />
          <FormatBadge format="MP3" />
          <FormatBadge format="MP4" />
        </div>

        <div className="text-center">
          <h3 className="text-xl md:text-2xl font-bold font-display text-black">
            ENTRADA DA
          </h3>
          <div className="inline-block bg-yellow-400 px-4 py-1 mt-1">
            <h3 className="text-xl md:text-2xl font-bold font-display text-black">
              NOIVA
            </h3>
          </div>
        </div>

        <div className="flex justify-center my-4">
          <img src={noivaImg} alt="Entrada da Noiva" className="h-40 object-contain" width="133" height="280" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Especial Entrada da Noiva</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Perfeito para cerimônias</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Marcha Nupcial + Clarinada</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>25 Mashups</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3">
        <p className="text-2xl md:text-3xl font-bold text-center text-black">R$ 97,00 à vista</p>
      </div>
    </article>
  );
};

// Card 6 - Atualizações 2026 (Fundo Branco com Moldura e 2026 Dourado)
const Card6Atualizacoes2026 = () => {
  return (
    <article
      className="border-2 border-black rounded-xl p-6 smooth-transition hover:-translate-y-1 hover:shadow-elegant group flex flex-col h-full bg-white"
      aria-label="Atualizações 2026 com 120 novas músicas"
    >
      <div className="space-y-4 flex-grow">
        <div className="flex gap-2 flex-wrap justify-center">
          <FormatBadge format="PDF" />
          <FormatBadge format="MP3" />
          <FormatBadge format="MP4" />
        </div>

        <div className="flex justify-center my-4">
          <img src={atualizacoes2026Img} alt="Atualizações 2026" className="h-32 object-contain" width="224" height="160" loading="lazy" decoding="async" />
        </div>

        <ul className="space-y-2 text-left">
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>120 novas músicas que serão adicionadas</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>10 novas músicas por mês</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-black">
            <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
            <span>Acesso às futuras atualizações de 2026</span>
          </li>
        </ul>
      </div>

      <div className="mt-auto pt-4 space-y-3">
        <p className="text-2xl md:text-3xl font-bold text-center text-black">R$ 197,00 à vista</p>
      </div>
    </article>
  );
};

export const KitContent = () => {
  return (
    <section id="conteudo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            A última oferta
          </h2>
        </div>

        {/* Grid de produtos responsivo com 6 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          <Card1KitPlaybacks />
          <Card2BookVideo />
          <Card3Gospel />
          <Card4Natal />
          <Card5Noiva />
          <Card6Atualizacoes2026 />
        </div>

        {/* Valor Total e Oferta */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="backdrop-blur-md bg-gradient-to-br from-primary/10 to-blue-bright/10 rounded-xl p-8 space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-2xl font-bold text-muted-foreground">
                Valor Total: <span className="line-through">R$ 1.582,00</span>
              </p>
              <p className="text-5xl md:text-6xl font-bold text-primary">
                Tudo por R$ 94,00
              </p>
              <p className="text-xl text-foreground">Ou 12x de R$ 9,72</p>
            </div>

            <Button 
              asChild 
              size="default"
              className="button-3d text-sm px-6 py-4 h-auto border-0 rounded-lg text-center"
            >
              <a href={HOTMART_URL} target="_blank" rel="noopener noreferrer" className="text-center" aria-label="Adquirir Kit Partituras e Playbacks por R$ 94,00 ou 12x de R$ 9,72">
                Adquirir Agora por R$ 94,00<br />ou 12x de R$ 9,72
              </a>
            </Button>

            <p className="text-sm font-semibold text-primary">(Economize 93%)</p>
          </div>

          {/* Prazo */}
          <div className="bg-red-600 text-white rounded-xl p-6 text-center space-y-4">
            <p className="text-xl font-bold">
              📅 Após 31 de dezembro, o projeto sai do ar e não será mais vendido.
            </p>
          </div>

          {/* Bônus e Benefícios */}
          <div className="bg-card border border-border rounded-xl p-8 space-y-6">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground text-center mb-6">Bônus</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Grupo VIP de clientes</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Lista das Músicas Editável no Canvas</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Garantia por nossa conta</p>
                  <p className="text-sm text-muted-foreground">7 Dias pra você usar e testar</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Pastas Muito bem Organizadas no Google Drive</p>
                  <p className="text-sm text-muted-foreground">com acesso imediato E VITALÍCIO</p>
                  <p className="text-sm italic text-muted-foreground">"Faça o download quando quiser"</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Suporte via Whatsapp</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Atualizações mensais</p>
                  <p className="text-sm text-muted-foreground">MÚSICAS NOVAS até dezembro de 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
