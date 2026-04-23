export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-display text-white/90 text-lg">Alice Damasceno</p>
          <p className="text-xs font-sans text-white/40 mt-0.5 tracking-wide">
            Psicóloga Clínica · CRP 03/35187 · Salvador, BA
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#sobre"
            className="text-xs font-sans text-white/50 hover:text-white/80 transition-colors"
          >
            Sobre
          </a>
          <a
            href="#abordagem"
            className="text-xs font-sans text-white/50 hover:text-white/80 transition-colors"
          >
            Abordagem
          </a>
          <a
            href="#faq"
            className="text-xs font-sans text-white/50 hover:text-white/80 transition-colors"
          >
            FAQ
          </a>
          <a
            href="#contato"
            className="text-xs font-sans text-white/50 hover:text-white/80 transition-colors"
          >
            Contato
          </a>
        </div>

        <p className="text-xs font-sans text-white/30">
          © {year} Alice Damasceno
        </p>
      </div>
    </footer>
  )
}
