import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    number: '01',
    title: 'Entre em contato',
    description:
      'Me envie uma mensagem ou preencha o formulário. Sem compromisso — só uma conversa inicial para entender o que você está passando.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Primeira sessão de acolhimento',
    description:
      'Nessa sessão você pode falar livremente. Não há certo ou errado. É o momento de nos conhecer e sentir se faz sentido continuarmos juntas.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Construção do processo terapêutico',
    description:
      'A partir do segundo encontro, trabalhamos de forma estruturada — objetivos claros, técnicas adaptadas e sessões semanais por videochamada, de onde você estiver no Brasil.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const ref = useReveal()

  return (
    <section
      id="como-funciona"
      className="py-24 lg:py-32 relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(135deg, #EEF4FA 0%, #F5F9FB 50%, #EAF2F5 100%)' }}
    >
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-azure-pastel/10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-azure-grey/15 translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Como funciona
            </p>
            <span className="w-8 h-px bg-azure-pastel" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2]">
            Começar é mais{' '}
            <em className="not-italic text-azure-muted font-medium">simples</em>{' '}
            do que parece.
          </h2>
        </div>

        {/* Steps */}
        <div className="relative grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Connector line (desktop) */}
          <div className="absolute top-14 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] hidden lg:block">
            <div className="h-px bg-gradient-to-r from-azure-pastel/40 via-azure-pastel/60 to-azure-pastel/40" />
            <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-azure-pastel/60" />
          </div>

          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`reveal reveal-delay-${i + 2} relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-azure-grey/20 shadow-sm hover:shadow-md hover:shadow-azure-pastel/10 transition-all duration-400`}
            >
              {/* Number */}
              <div className="flex items-start justify-between mb-6">
                <span className="font-display text-6xl font-medium text-azure-grey/30 leading-none">
                  {step.number}
                </span>
                <div className="p-2.5 bg-azure-grey/20 rounded-xl text-azure-muted">
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-medium text-ink mb-3">
                {step.title}
              </h3>
              <p className="font-sans font-light text-ink-600 text-sm leading-relaxed">
                {step.description}
              </p>

              {/* Bottom accent */}
              <div className="mt-6 h-0.5 w-12 bg-azure-pastel rounded-full" />
            </div>
          ))}
        </div>

        {/* Feature pills */}
        <div className="reveal reveal-delay-5 mt-12 flex flex-wrap justify-center gap-3">
          {['Sessões de 50 min', 'Google Meet ou Zoom', 'Horários flexíveis', 'Processo personalizado', 'Atendimento semanal'].map((p) => (
            <span
              key={p}
              className="px-4 py-2 bg-white/70 backdrop-blur-sm text-xs font-sans font-medium text-ink-600 border border-azure-grey/30 rounded-full"
            >
              {p}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal reveal-delay-6 mt-10 text-center">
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
