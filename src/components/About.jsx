import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="sobre" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left — Photo */}
        <div className="reveal relative flex justify-center">
          <div className="relative w-full max-w-xs lg:max-w-sm">
            <div className="absolute -top-6 -left-6 w-48 h-48 rounded-full bg-azure-grey/20 border border-azure-grey/30" />
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-azure-pastel/15 border border-azure-pastel/20" />

            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-azure-grey/30 to-azure-pastel/15 border border-azure-grey/20 shadow-xl shadow-azure-muted/8">
              <img src="/alice-2.jpeg" alt="Alice Damasceno, psicóloga clínica baseada em Salvador com atendimento online" className="w-full h-full object-cover" />

              {/* Floating tag */}
              <div className="absolute top-4 right-4 bg-azure-muted text-white text-xs font-sans font-medium px-3 py-1.5 rounded-full">
                Salvador, BA
              </div>
            </div>

            {/* Credential line */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex-1 h-px bg-azure-grey/40" />
              <p className="text-xs font-sans text-ink-400 whitespace-nowrap tracking-wide">
                Especialista TCC · ACT · PUC-RS
              </p>
              <div className="flex-1 h-px bg-azure-grey/40" />
            </div>
          </div>
        </div>

        {/* Right — Text */}
        <div className="flex flex-col gap-7">
          {/* Eyebrow */}
          <div className="reveal flex items-center gap-3">
            <span className="w-6 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Sobre mim
            </p>
          </div>

          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2]">
            A terapia funciona quando você se sente{' '}
            <em className="not-italic text-azure-muted font-medium">
              segura para ser quem é.
            </em>
          </h2>

          <div className="space-y-4">
            <p className="reveal reveal-delay-2 font-sans font-light text-ink-600 leading-relaxed">
              Olá! Sou Alice Damasceno, psicóloga clínica baseada em Salvador,
              com atendimento 100% online para pessoas em todo o Brasil. Acredito
              que cada pessoa carrega uma história única — e que a terapia é o
              espaço onde você pode, finalmente, colocar isso pra fora com
              acolhimento e cuidado.
            </p>
            <p className="reveal reveal-delay-3 font-sans font-light text-ink-600 leading-relaxed">
              Sou especialista em Terapia Cognitivo-Comportamental (TCC) e
              Terapia de Aceitação e Compromisso (ACT), com formações pelo Grupo
              PBE — Faculdade FaCiência e pelo Beck Institute. Atualmente curso
              pós-graduação em Emoções em Psicoterapia: Regulação Emocional e
              Práticas Clínicas pela PUC-RS, aprofundando minha prática com
              evidências científicas atuais.
            </p>
            <p className="reveal reveal-delay-4 font-sans font-light text-ink-600 leading-relaxed">
              Atendo adultos e adolescentes a partir de 15 anos que querem ir
              além de sobreviver o dia — e começar a viver com mais clareza,
              equilíbrio e propósito.
            </p>
          </div>

          {/* Badges */}
          <div className="reveal reveal-delay-5 flex flex-wrap gap-2 pt-2">
            {['TCC', 'ACT', 'Beck Institute', 'PUC-RS', 'CRP 03/35187'].map((b) => (
              <span
                key={b}
                className="px-3 py-1.5 text-xs font-sans font-medium text-azure-muted border border-azure-pastel/50 rounded-full bg-azure-grey/10"
              >
                {b}
              </span>
            ))}
          </div>

          <div className="reveal reveal-delay-6">
            <a
              href="#contato"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-azure-muted text-white font-sans font-medium text-sm rounded-full hover:bg-azure-pastel transition-colors duration-300 group shadow-sm"
            >
              Agendar sessão
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
