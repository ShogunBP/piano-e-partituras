import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";

  const faqs = [
    {
      question: "1. Posso fazer o Download?",
      answer: "Sim. Após baixar os arquivos do Google Drive, você poderá usá-los normalmente, mesmo sem conexão com a internet.",
    },
    {
      question: "2. As partituras estão em qual formato?",
      answer: "As partituras estão em formato PDF e Vídeo Mp4. Podem ser abertas em qualquer dispositivo, ou impressas.",
    },
    {
      question: "3. Os playbacks funcionam em qual aplicativo?",
      answer: "Os playbacks estão em formato MP3 e funcionam em qualquer aplicativo de reprodução de áudio, como celular, computador, tablet, caixas de som e sistemas de som profissionais que tocam Mp3.",
    },
    {
      question: "4. As músicas estão no mesmo tom das versões originais?",
      answer: "Sim. Todas as músicas estão no mesmo tom das versões originais + outros tons adicionais, todas as músicas em vários tons.",
    },
    {
      question: "5. O material é liberado imediatamente após a compra?",
      answer: "Sim. Assim que o pagamento é confirmado, você recebe automaticamente o link do Google Drive com acesso completo ao material.",
    },
    {
      question: "7. Tem garantia?",
      answer: "Sim. Você tem 7 dias de garantia. Se não estiver satisfeito com o material, poderá solicitar o reembolso dentro desse prazo.",
    },
    {
      question: "8. Posso usar os playbacks em apresentações ao vivo?",
      answer: "Sim! O material foi criado especialmente para músicos profissionais e pode ser usado em casamentos, eventos e apresentações ao vivo sem restrições.",
    },
    {
      question: "9. O material será atualizado no futuro?",
      answer: "Sim. As atualizações são feitas periodicamente, e quem já comprou recebe as novas versões automaticamente, sem custo adicional.",
    },
    {
      question: "10. O pagamento é seguro?",
      answer: "Sim. O pagamento é processado pela Hotmart, e seus dados são protegidos por criptografia.",
    },
    {
      question: "11. Posso acessar de outro dispositivo?",
      answer: "Sim. O link do Google Drive pode ser aberto de qualquer dispositivo, seja celular, computador, notebook ou tablet, usando o mesmo e-mail da compra.",
    },
    {
      question: "12. Posso escolher só algumas músicas?",
      answer: "Não. As músicas são vendidas em pacotes completos. Isso garante um preço muito mais acessível do que se fossem vendidas individualmente.",
    },
    {
      question: "13. O que acontece se eu perder o acesso ao Google Drive?",
      answer: "Você pode solicitar novamente o link pelo suporte. O acesso é vitalício, então você não perde seu material.",
    },
    {
      question: "14. O conteúdo é igual ao de sites gratuitos de partituras?",
      answer: "Não. O material é exclusivo, feito profissionalmente e sincronizado com gravações reais de piano — não há nada igual disponível gratuitamente na internet.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-background border border-border rounded-lg px-6 py-4 shadow-sm"
              >
                <h3 className="text-left font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <Button 
              asChild 
              size="default"
              className="button-3d text-sm px-6 py-4 h-auto border-0 rounded-lg text-center leading-tight"
            >
              <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="text-center">
                Adquirir Agora por R$ 94,00<br />ou 12x de R$ 9,72
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
