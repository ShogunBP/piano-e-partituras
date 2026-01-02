import { Button } from "@/components/ui/button";
import { Shield, Lock } from "lucide-react";

export const Guarantee = () => {
  const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";

  return (
    <section id="garantia" className="py-20 bg-background">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-8 md:p-12 shadow-elegant space-y-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Compra 100% Segura e Garantida
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-primary flex-shrink-0" />
                  <h3 className="font-semibold text-foreground">Garantia de 7 dias</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Se não curtir o material, você tem 7 dias para solicitar reembolso total, 
                  sem perguntas.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Lock className="w-6 h-6 text-primary flex-shrink-0" />
                  <h3 className="font-semibold text-foreground">Pagamento seguro</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Todas as transações são processadas pela Hotmart com criptografia de ponta 
                  a ponta.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Button 
                asChild 
                size="default"
                className="w-full button-3d text-sm px-6 py-4 h-auto border-0 rounded-lg text-center leading-tight"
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
