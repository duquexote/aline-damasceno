import { useReveal } from '../hooks/useReveal'

export default function CTAFinal() {
  const ref = useReveal()

  return (
    <section
      id="contato"
      className="py-24 lg:py-32 relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(135deg, #3A5168 0%, #5F86A7 45%, #8FB5DA 100%)' }}
    >
      {/* Decorative rings */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full border border-white/10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full border border-white/10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full border border-white/8 translate-x-1/3 translate-y-1/3 pointer-events-none" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay opacity-50 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <div className="reveal flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-white/40" />
          <p className="text-xs font-sans font-medium text-white/70 tracking-[0.2em] uppercase">
            Dê o primeiro passo
          </p>
          <span className="w-8 h-px bg-white/40" />
        </div>

        {/* Headline */}
        <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-6xl font-medium text-white leading-[1.15] mb-6">
          Você não precisa resolver tudo{' '}
          <em className="not-italic font-medium">antes de pedir ajuda.</em>
        </h2>

        {/* Body */}
        <p className="reveal reveal-delay-2 font-sans font-light text-white/80 text-lg leading-relaxed max-w-xl mx-auto mb-3">
          Muitas pessoas esperam chegar ao limite para buscar apoio. Mas a
          terapia funciona melhor quando você começa antes disso — quando ainda
          há energia, clareza e abertura para trabalhar.
        </p>
        <p className="reveal reveal-delay-3 font-sans font-light text-white/80 text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Se você chegou até aqui, provavelmente já sabe que algo precisa mudar.
          Dê o primeiro passo — de onde você estiver.
        </p>

        {/* CTA Button */}
        <div className="reveal reveal-delay-4">
          <a
            href="https://wa.me/55"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-azure-muted font-sans font-semibold text-base rounded-full shadow-2xl shadow-ink/30 hover:bg-azure-grey hover:text-white transition-all duration-300 group"
          >
            Quero começar minha jornada
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Support line */}
        <p className="reveal reveal-delay-5 mt-7 text-sm font-sans font-light text-white/60 tracking-wide">
          Atendimento online · Salvador e todo o Brasil · Adultos e adolescentes · Resposta em até 24h
        </p>
      </div>
    </section>
  )
}
