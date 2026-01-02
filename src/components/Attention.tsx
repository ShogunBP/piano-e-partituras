export const Attention = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-12 text-center">
            Atenção!
          </h2>

          <div className="space-y-6 text-base md:text-lg">
            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">❌</span>
              <p className="text-foreground">Não incluímos playbacks Pirata</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">✅</span>
              <p className="text-foreground">Esse é um material exclusivo feito pelo Pianista e Produtor Guilherme Vieira.</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">❌</span>
              <p className="text-foreground">Não incluímos métodos nem acervos de partituras que se encontra grátis na internet</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">✅</span>
              <p className="text-foreground">Esse material é fruto de melhoria contínua de vários anos, revisado e corrigido de ponta a ponta. Você está adquirindo acesso a um material original.</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">❌</span>
              <p className="text-foreground">Não incluímos Playbacks do estilo MIDI ou Karaoke</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">✅</span>
              <p className="text-foreground">Você a partir de agora vai tocar como se tivesse um pianista profissional do seu lado te acompanhando.</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">❌</span>
              <p className="text-foreground">Não é um Curso de Música</p>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl flex-shrink-0">✅</span>
              <p className="text-foreground">Mas vai te ajudar a tocar muito melhor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
