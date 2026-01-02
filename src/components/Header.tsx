import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@/assets/icone.webp";
import whatsappIcon from "@/assets/whatsapp.svg";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";
  const whatsappSupportUrl = "https://api.whatsapp.com/send/?phone=5511985095005&text=Tenho%20uma%20d%C3%BAvida&type=phone_number&app_absent=0";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-effect ${
        isScrolled ? "shadow-elegant" : ""
      }`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-20">
          <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center" aria-label="Voltar ao topo da página">
            <img src={logoImage} alt="Logo Guilo Music" className="h-10" width="40" height="40" loading="eager" decoding="async" fetchPriority="high" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("conteudo")}
              className="text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Conteúdo"
            >
              Conteúdo
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className="text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Depoimentos"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection("produtor")}
              className="text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção do Produtor"
            >
              Produtor
            </button>
            <button
              onClick={() => scrollToSection("garantia")}
              className="text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Garantia"
            >
              Garantia
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de FAQ"
            >
              FAQ
            </button>
            <Button asChild size="sm" className="button-3d border-0 rounded-lg">
              <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" aria-label="Adquirir Kit Partituras e Playbacks">Adquirir Agora</a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-6 space-y-4">
            <button
              onClick={() => scrollToSection("conteudo")}
              className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Conteúdo"
            >
              Conteúdo
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Depoimentos"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection("produtor")}
              className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção do Produtor"
            >
              Produtor
            </button>
            <button
              onClick={() => scrollToSection("garantia")}
              className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de Garantia"
            >
              Garantia
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="block w-full text-left py-2 text-sm font-medium text-foreground hover:text-primary smooth-transition"
              aria-label="Navegar para seção de FAQ"
            >
              FAQ
            </button>
            <Button asChild size="sm" className="w-full button-3d border-0 rounded-lg">
              <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" aria-label="Adquirir Kit Partituras e Playbacks">Adquirir Agora</a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};
