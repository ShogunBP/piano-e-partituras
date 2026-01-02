import { CreditCard, Mail, Download, Music2 } from "lucide-react";

export const HowItWorks = () => {
  const steps = [
    {
      icon: CreditCard,
      title: "Compra segura na Hotmart",
      description: "Pagamento processado com total segurança",
    },
    {
      icon: Mail,
      title: "Acesso enviado automaticamente",
      description: "Link do Google Drive direto no seu e-mail",
    },
    {
      icon: Download,
      title: "Baixe todo o material",
      description: "Partituras (PDF/MP4) e playbacks (MP3)",
    },
    {
      icon: Music2,
      title: "Toque ao vivo com segurança",
      description: "Repertório preparado em vários tons",
    },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Como funciona
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative text-center space-y-4 p-6 bg-background rounded-xl border border-border hover:border-primary smooth-transition hover-lift"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="flex justify-center pt-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
