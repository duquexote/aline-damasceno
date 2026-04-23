import { useReveal } from '../hooks/useReveal'

const methods = [
  {
    tag: 'TCC',
    title: 'Terapia Cognitivo-Comportamental',
    subtitle: '(TCC)',
    description:
      'A TCC trabalha a conexão entre o que você pensa, o que você sente e como você age. Juntas, identificamos padrões que geram sofrimento e desenvolvemos novas formas de responder à vida.',
    tags: ['Ansiedade', 'Depressão', 'Fobias', 'TOC', 'Insônia', 'Baixa autoestima', 'Estresse'],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    tag: 'ACT',
    title: 'Terapia de Aceitação e Compromisso',
    subtitle: '(ACT)',
    description:
      'A ACT te ensina a se relacionar de outra forma com pensamentos e emoções difíceis — sem lutar contra eles, mas agindo de acordo com o que realmente importa pra você.',
    tags: ['Burnout', 'Sofrimento crônico', 'Regulação emocional', 'Falta de propósito', 'Decisões difíceis'],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
]

export default function Approach() {
  const ref = useReveal()

  return (
    <section id="abordagem" className="py-24 lg:py-32 bg-cream-50 noise-overlay" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Abordagem e método
            </p>
            <span className="w-8 h-px bg-azure-pastel" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2] max-w-2xl mx-auto">
            Técnicas com{' '}
            <em className="not-italic text-azure-muted font-medium">comprovação científica.</em>{' '}
            Aplicadas com cuidado. Adaptadas para você.
          </h2>
          <p className="reveal reveal-delay-2 mt-5 font-sans font-light text-ink-600 text-lg max-w-xl mx-auto leading-relaxed">
            Trabalho com duas abordagens reconhecidas pela ciência — cada processo
            construído de acordo com o que você precisa, sem fórmulas prontas.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {methods.map((m, i) => (
            <div
              key={m.tag}
              className={`reveal reveal-delay-${i + 3} group relative bg-white rounded-3xl p-8 lg:p-10 border border-azure-grey/20 shadow-sm hover:shadow-md hover:shadow-azure-pastel/15 transition-all duration-400 overflow-hidden`}
            >
              {/* Background blob */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-azure-grey/10 -translate-y-1/2 translate-x-1/2 group-hover:bg-azure-pastel/15 transition-colors duration-500" />

              {/* Tag */}
              <div className="relative flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-azure-grey/20 rounded-xl text-azure-muted group-hover:bg-azure-pastel/20 transition-colors duration-300">
                    {m.icon}
                  </div>
                  <span className="font-display text-5xl font-medium text-azure-grey/50 group-hover:text-azure-pastel/60 transition-colors duration-300">
                    {m.tag}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="relative font-display text-2xl lg:text-3xl font-medium text-ink leading-tight mb-1">
                {m.title}
              </h3>
              <p className="font-display text-lg text-azure-muted font-medium mb-4">{m.subtitle}</p>

              {/* Description */}
              <p className="relative font-sans font-light text-ink-600 leading-relaxed mb-6">
                {m.description}
              </p>

              {/* Divider */}
              <div className="relative h-px bg-gradient-to-r from-azure-grey/40 to-transparent mb-5" />

              {/* Indication tags */}
              <div className="relative">
                <p className="text-xs font-sans font-medium text-ink-400 tracking-[0.15em] uppercase mb-3">
                  Indicada para
                </p>
                <div className="flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-sans text-azure-muted bg-azure-grey/15 rounded-full border border-azure-grey/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
