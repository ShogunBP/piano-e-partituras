import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const LastChancePopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5511985095005&text=Ol%C3%A1%2C+tenho+interesse+no+Kit+Partituras+%2B+Playbacks.&type=phone_number&app_absent=0";

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative backdrop-blur-md bg-background/70 rounded-2xl p-8 max-w-md w-full shadow-elegant animate-scale-in">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground smooth-transition"
          aria-label="Fechar popup"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-display font-bold text-primary">
              ⚠️ ÚLTIMA CHANCE!
            </h2>
            <p className="text-xl font-semibold text-foreground">
              Esta é sua última oportunidade de adquirir
            </p>
          </div>

          <div className="bg-red-600 text-white rounded-lg p-4">
            <p className="font-bold text-lg">
              📅 Após 31 de dezembro, o projeto sai do ar e não será mais vendido.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
