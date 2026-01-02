import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in">
      <Button
        asChild
        size="default"
        className="button-3d text-xs sm:text-sm px-4 sm:px-6 py-3 sm:py-4 h-auto border-0 rounded-lg shadow-lg text-center leading-tight"
      >
        <a 
          href={hotmartUrl} 
          target="_blank"
          rel="noopener noreferrer"
          className="text-center"
          aria-label="Adquirir Kit Partituras e Playbacks por R$ 94,00 ou 12x de R$ 9,72"
        >
          <span className="hidden sm:inline">Adquirir Agora por R$ 94,00<br />ou 12x de R$ 9,72</span>
          <span className="sm:hidden">Adquirir<br />R$ 94,00</span>
        </a>
      </Button>
    </div>
  );
};
