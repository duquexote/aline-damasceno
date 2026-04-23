import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const faqs = [
  {
    q: 'O que é a Terapia Cognitivo-Comportamental (TCC)?',
    a: 'A TCC é uma das abordagens mais estudadas da psicologia. Ela trabalha a conexão entre pensamentos, emoções e comportamentos — identificando padrões que geram sofrimento e desenvolvendo formas mais saudáveis de responder à vida.',
  },
  {
    q: 'O que é a ACT e como ela difere da TCC?',
    a: 'A ACT — Terapia de Aceitação e Compromisso — ensina a se relacionar de outra forma com pensamentos difíceis, sem lutar contra eles, e a agir de acordo com seus valores. Complementa muito bem a TCC e é especialmente útil em casos de sofrimento crônico e regulação emocional.',
  },
  {
    q: 'Como funcionam as sessões online?',
    a: 'As sessões acontecem por videochamada (Google Meet ou Zoom), com duração de 50 minutos. Você só precisa de um lugar tranquilo e conexão com internet — de qualquer cidade do Brasil.',
  },
  {
    q: 'Você atende pessoas de fora de Salvador?',
    a: 'Sim! Atendo online pacientes de todo o Brasil. A localização geográfica não é uma barreira.',
  },
  {
    q: 'Você atende adolescentes?',
    a: 'Sim. Atendo adolescentes a partir de 15 anos, com abordagem adaptada para essa fase da vida.',
  },
  {
    q: 'Com qual frequência nos encontramos?',
    a: 'O formato mais indicado é semanal — garante consistência e avanço real no processo terapêutico.',
  },
  {
    q: 'A terapia online é tão eficaz quanto a presencial?',
    a: 'Sim. Estudos mostram eficácia equivalente para a maioria dos casos — com a vantagem da flexibilidade de atendimento de onde você estiver.',
  },
  {
    q: 'Como sei se a terapia é pra mim?',
    a: 'Se você sente que algo não está bem — mesmo sem saber exatamente o quê — isso já é motivo suficiente para começar. A terapia não é só para crises.',
  },
]

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-azure-grey/20 last:border-none">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-sans font-medium text-ink text-sm lg:text-base leading-snug group-hover:text-azure-muted transition-colors duration-200">
          {faq.q}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border border-azure-grey/50 flex items-center justify-center text-azure-muted transition-all duration-300 mt-0.5 ${
            isOpen ? 'bg-azure-muted border-azure-muted text-white rotate-45' : 'group-hover:border-azure-muted'
          }`}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-400 ease-in-out ${
          isOpen ? 'max-h-64 pb-5' : 'max-h-0'
        }`}
      >
        <p className="font-sans font-light text-ink-600 text-sm leading-relaxed pr-10">
          {faq.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const ref = useReveal()

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  const half = Math.ceil(faqs.length / 2)
  const leftFaqs = faqs.slice(0, half)
  const rightFaqs = faqs.slice(half)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-cream-50 noise-overlay" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 max-w-xl">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-azure-pastel" />
            <p className="text-xs font-sans font-medium text-azure-muted tracking-[0.2em] uppercase">
              Dúvidas frequentes
            </p>
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-4xl lg:text-5xl font-medium text-ink leading-[1.2]">
            Respondendo o que você{' '}
            <em className="not-italic text-azure-muted font-medium">provavelmente quer saber</em>
          </h2>
        </div>

        {/* Two-column accordion on desktop */}
        <div className="reveal reveal-delay-2 grid lg:grid-cols-2 gap-0 lg:gap-12">
          {/* Left column */}
          <div className="bg-white rounded-3xl p-6 lg:p-8 border border-azure-grey/15 shadow-sm">
            {leftFaqs.map((faq, i) => (
              <AccordionItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          {/* Right column */}
          <div className="mt-4 lg:mt-0">
            <div className="bg-white rounded-3xl p-6 lg:p-8 border border-azure-grey/15 shadow-sm mb-6">
              {rightFaqs.map((faq, i) => (
                <AccordionItem
                  key={i + half}
                  faq={faq}
                  isOpen={openIndex === i + half}
                  onToggle={() => toggle(i + half)}
                />
              ))}
            </div>

            {/* Sidebar CTA */}
            <div className="bg-azure-muted rounded-3xl p-8 text-white">
              <p className="font-display text-2xl font-medium leading-snug mb-2">
                Ainda tem dúvidas?
              </p>
              <p className="font-sans font-light text-white/80 text-sm mb-5 leading-relaxed">
                Fale comigo pelo WhatsApp. Respondo em até 24h.
              </p>
              <a
                href="https://wa.me/55"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-azure-muted font-sans font-medium text-sm rounded-full hover:bg-azure-grey/20 hover:text-white transition-colors duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.108.549 4.089 1.511 5.803L.057 23.927a.5.5 0 00.61.61l6.124-1.454A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.93 9.93 0 01-5.077-1.387l-.363-.215-3.763.894.912-3.643-.236-.375A9.972 9.972 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
