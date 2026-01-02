import { Button } from "@/components/ui/button";
import logoWhiteImage from "@/assets/icone-branco.webp";
import whatsappIcon from "@/assets/whatsapp.svg";

export const Footer = () => {
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5511985095005&text=Tenho%20uma%20d%C3%BAvida&type=phone_number&app_absent=0";

  return (
    <footer className="bg-blue-dark text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logoWhiteImage} alt="Logo" className="h-12" width="48" height="48" loading="lazy" decoding="async" />
            <p className="text-background/80 text-sm">
              Kit Partituras + Playbacks (Piano)
              <br />
              Material profissional para eventos
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Links Úteis</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <a href="#" className="hover:text-blue-bright smooth-transition">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-bright smooth-transition">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-bright smooth-transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Suporte</h4>
            <Button
              asChild
              size="sm"
              className="bg-[#25D366] hover:bg-[#20BA5A] text-white border-0 rounded-lg"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="w-4 h-4" />
                Suporte
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/60">
          <p>© Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
