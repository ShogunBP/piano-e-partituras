import { Button } from "@/components/ui/button";
import { CheckCircle2, Lock, Clock, Star } from "lucide-react";

export const Hero = () => {
  const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";

  return (
    <section id="hero" className="pt-24 pb-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Video and Content Side by Side */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* VSL Video Vertical (Reels Style) */}
            <div className="flex justify-center">
              <div 
                className="relative overflow-hidden bg-black"
                style={{
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-blue)',
                  maxWidth: '380px',
                  width: '100%',
                  aspectRatio: '9/16'
                }}
              >
                <div 
                  id="180a5ed1-a670-4bda-9165-6cd8359a5905" 
                  style={{ 
                    position: 'relative', 
                    width: '100%', 
                    padding: '177.78% 0 0' 
                  }}
                >
                  <iframe 
                    src="https://player-vz-a6393e15-e67.tv.pandavideo.com.br/embed/?v=180a5ed1-a670-4bda-9165-6cd8359a5905" 
                    style={{ 
                      border: 'none', 
                      position: 'absolute', 
                      top: 0, 
                      left: 0 
                    }} 
                    allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture" 
                    allowFullScreen
                    width="100%" 
                    height="100%"
                    title="Vídeo de apresentação do Kit Partituras e Playbacks"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Side Content */}
            <div className="space-y-6 flex flex-col justify-center">
              {/* Title and Subtitle */}
              <div className="space-y-3 text-left">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-blue-dark leading-tight">
                  Última chance
                </h1>
              </div>

              {/* 5 Stars */}
              <div className="flex items-center gap-1">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>

              {/* Social Proof */}
              <p className="text-lg md:text-xl text-foreground font-semibold text-left">
                +487 músicos no Brasil e no mundo usam e aprovam
              </p>

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Acesso imediato</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Pagamento Hotmart</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">7 dias de garantia</span>
                </div>
              </div>

              {/* CTA Button */}
              <Button 
                asChild 
                size="default"
                className="button-3d text-xs sm:text-sm leading-tight py-3 h-auto text-center w-full md:w-auto"
              >
                <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="text-center" aria-label="Adquirir Kit Partituras e Playbacks por R$ 94,00 ou 12x de R$ 9,72">
                  Adquirir Agora por R$ 94,00<br />ou 12x de R$ 9,72
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
