import { useReveal } from '../hooks/useReveal'

const topics = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Ansiedade',
    description:
      'Quando a preocupação não para e seu corpo vive em alerta — mesmo sem um motivo aparente. Atendo online para Salvador e todo o Brasil.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
    title: 'Depressão',
    description:
      'Aquela sensação de peso, vazio ou de que nada vai mudar. Não é fraqueza — é algo que tem tratamento com apoio especializado.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Regulação Emocional',
    description:
      'Dificuldade em lidar com emoções intensas, reações desproporcionais ou sensação de estar sempre no limite.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Autoconhecimento',
    description:
      'Para quem quer entender seus padrões, valores e o que realmente importa na sua vida.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Burnout e Trabalho',
    description:
      'Esgotamento, falta de motivação ou sensação de que o trabalho tomou conta de tudo. Sessões online que se encaixam na sua rotina.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Adolescentes (15+)',
    description:
      'Atendo jovens a partir de 15 anos com dificuldades emocionais, de adaptação, ansiedade ou autoconhecimento.',
  },
]

export default function ForWhom() {
  const ref = useReveal()

  return (
    <section id="para-quem" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 max-w-xl">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Posso te ajudar com
            </p>
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2]">
            Você não precisa estar em crise{' '}
            <em className="not-italic text-azure-muted font-medium">para começar.</em>{' '}
            Só precisa querer algo diferente.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map((t, i) => (
            <div
              key={t.title}
              className={`reveal reveal-delay-${Math.min(i + 2, 6)} group p-7 rounded-2xl border border-azure-grey/20 hover:border-azure-pastel/40 hover:bg-azure-grey/5 transition-all duration-300`}
            >
              {/* Icon */}
              <div className="mb-5 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-azure-grey/20 text-azure-muted group-hover:bg-azure-pastel/20 transition-colors duration-300">
                {t.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-medium text-ink mb-2">{t.title}</h3>

              {/* Description */}
              <p className="font-sans font-light text-ink-600 text-sm leading-relaxed">
                {t.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal reveal-delay-6 mt-12 text-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 bg-azure-muted text-white font-sans font-medium text-sm rounded-full hover:bg-azure-pastel transition-colors duration-300 shadow-sm group"
          >
            Quero começar
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
