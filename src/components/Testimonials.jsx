import { useReveal } from '../hooks/useReveal'

const testimonials = [
  {
    stars: 5,
    text: 'Eu não conseguia controlar minha ansiedade e achava que era assim mesmo. Com a Alice, aprendi a entender o que estava por trás disso. Hoje tenho ferramentas reais pra lidar com o que sinto.',
    name: 'Paciente anônima',
    city: 'Salvador, BA',
    initial: 'S',
  },
  {
    stars: 5,
    text: 'O atendimento online facilitou muito — consigo manter constância na terapia mesmo com a minha rotina corrida. A Alice é muito acolhedora e as sessões me ajudam a semana inteira.',
    name: 'Paciente anônima',
    city: 'São Paulo, SP',
    initial: 'C',
  },
  {
    stars: 5,
    text: 'Comecei a terapia sem saber muito bem o que esperar. Hoje consigo identificar meus padrões e agir diferente. É uma mudança real, não só conversa.',
    name: 'Paciente anônimo',
    city: 'Belo Horizonte, MG',
    initial: 'L',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-azure-pastel fill-azure-pastel" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section id="depoimentos" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Depoimentos
            </p>
            <span className="w-8 h-px bg-azure-pastel" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2]">
            O que dizem quem já{' '}
            <em className="not-italic text-azure-muted font-medium">passou por aqui</em>
          </h2>
          <p className="reveal reveal-delay-2 mt-3 text-xs font-sans text-ink-400 tracking-wide">
            Avaliações verificadas de pacientes reais.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 3} flex flex-col bg-cream-50 rounded-3xl p-7 border border-azure-grey/15 hover:border-azure-pastel/30 hover:shadow-md hover:shadow-azure-pastel/10 transition-all duration-300`}
            >
              {/* Stars */}
              <Stars count={t.stars} />

              {/* Quote */}
              <blockquote className="flex-1 mt-5 font-sans text-base font-light text-ink-600 leading-relaxed italic">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6 pt-5 border-t border-azure-grey/20 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-azure-pastel/20 flex items-center justify-center text-azure-muted font-display text-sm font-medium border border-azure-pastel/30">
                  {t.initial}
                </div>
                <div>
                  <p className="font-sans font-medium text-sm text-ink">{t.name}</p>
                  <p className="font-sans text-xs text-ink-400">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal reveal-delay-6 mt-12 text-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 bg-azure-muted text-white font-sans font-medium text-sm rounded-full hover:bg-azure-pastel transition-colors duration-300 shadow-sm group"
          >
            Agendar um atendimento
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
