export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream noise-overlay"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[55vw] h-[80vh] rounded-bl-[80px] bg-gradient-to-bl from-azure-grey/30 via-azure-pastel/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[40vh] rounded-tr-full bg-azure-grey/10 pointer-events-none" />

      {/* Floating ring decoration */}
      <div className="absolute top-1/4 right-[38%] w-64 h-64 rounded-full border border-azure-grey/25 pointer-events-none hidden lg:block" />
      <div className="absolute top-1/3 right-[36%] w-40 h-40 rounded-full border border-azure-pastel/20 pointer-events-none hidden lg:block" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — Text */}
        <div className="flex flex-col gap-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-azure-muted" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Alice Damasceno · Psicóloga Clínica Online em Salvador
            </p>
          </div>

          {/* H1 */}
          <h1 className="font-display text-5xl lg:text-6xl font-medium text-ink leading-[1.15] tracking-tight">
            Um espaço seguro para{' '}
            <em className="not-italic text-azure-muted font-medium">
              entender o que você sente
            </em>
            , regular suas emoções e construir uma vida com mais{' '}
            <span className="accent-underline">leveza.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-sans font-light text-ink-600 text-lg leading-relaxed max-w-lg">
            Psicoterapia online individual com atendimento para Salvador e todo
            o Brasil. Trabalho com TCC e ACT — abordagens baseadas em
            evidências — para que você avance de verdade, sem julgamentos.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-2">
            <div>
              <p className="font-display text-3xl font-medium text-azure-muted">50 min</p>
              <p className="text-xs font-sans text-ink-400 tracking-wide uppercase mt-0.5">por sessão</p>
            </div>
            <div className="w-px h-10 bg-azure-grey/40" />
            <div>
              <p className="font-display text-3xl font-medium text-azure-muted">100%</p>
              <p className="text-xs font-sans text-ink-400 tracking-wide uppercase mt-0.5">online</p>
            </div>
            <div className="w-px h-10 bg-azure-grey/40" />
            <div>
              <p className="font-display text-3xl font-medium text-azure-muted">Brasil</p>
              <p className="text-xs font-sans text-ink-400 tracking-wide uppercase mt-0.5">todo o país</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-azure-muted text-white font-sans font-medium text-sm rounded-full shadow-md shadow-azure-muted/30 hover:bg-azure-pastel hover:shadow-azure-pastel/30 transition-all duration-300 group"
            >
              Agendar minha primeira sessão
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center px-8 py-4 border border-azure-pastel/50 text-azure-muted font-sans font-medium text-sm rounded-full hover:border-azure-muted hover:bg-azure-grey/10 transition-all duration-300"
            >
              Entender como funciona
            </a>
          </div>
        </div>

        {/* Right — Photo placeholder (replace src with real photo) */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm lg:max-w-md">
            {/* Decorative card behind photo */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-azure-grey/30 border border-azure-grey/40" />
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-azure-pastel/20 border border-azure-pastel/30" />

            {/* Photo container */}
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-gradient-to-b from-azure-grey/40 to-azure-pastel/20 border border-azure-grey/30 shadow-2xl shadow-azure-muted/10">
              <img src="/alice-1.jpeg" alt="Alice Damasceno, psicóloga clínica online em Salvador, especialista em TCC e ACT" className="w-full h-full object-cover" />

              {/* Credential badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-azure-grey/20 shadow-sm">
                <p className="font-display text-sm font-medium text-ink">Alice Damasceno</p>
                <p className="text-xs font-sans text-ink-400 mt-0.5">Psicóloga Clínica · TCC & ACT · CRP 03/35187</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
