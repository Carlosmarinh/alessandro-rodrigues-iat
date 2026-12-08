import { ArrowUpRight } from 'lucide-react'
import {
  PRIMARY_WHATSAPP_URL,
  SECONDARY_ACTIONS,
  buildWhatsAppUrl,
  type SecondaryActionItem,
} from '../config/contact'
import {
  PrecisionTargetIcon,
  ReticleIcon,
  SafetyShieldIcon,
  ShotTimerIcon,
  WhatsAppIcon,
} from './TacticalIcons'

function renderActionIcon(icon: SecondaryActionItem['icon']) {
  switch (icon) {
    case 'shield':
      return <SafetyShieldIcon className="h-5 w-5" />
    case 'target':
      return <PrecisionTargetIcon className="h-5 w-5" />
    case 'timer':
      return <ShotTimerIcon className="h-5 w-5" />
  }
}

export function DirectActions() {
  return (
    <section aria-label="Ações diretas de atendimento" className="mt-5 space-y-3">
      {/* Botão Principal — Latão / Âmbar #C8963E com texto escuro e brilho metálico */}
      <a
        href={PRIMARY_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="metallic-sheen group relative flex w-full items-center justify-center gap-3 rounded-lg border border-[#E5BC6E]/60 bg-gradient-to-b from-[#D9A74B] via-[#C8963E] to-[#A97B2B] px-5 py-4 text-[#08090A] shadow-[0_10px_28px_rgba(200,150,62,0.24),inset_0_1px_0_rgba(255,244,218,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_14px_34px_rgba(200,150,62,0.34)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#08090A] transition-transform duration-200 group-hover:scale-110" />
        <span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-[0.11em] uppercase">
          AGENDAR INSTRUÇÃO NO WHATSAPP
        </span>
      </a>

      {/* Cards Secundários — Gunmetal #121417 com borda metálica #262A30 */}
      <div className="space-y-2.5 pt-1">
        {SECONDARY_ACTIONS.map((item) => (
          <a
            key={item.id}
            href={buildWhatsAppUrl(item.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="metallic-card-sheen group relative flex items-center gap-3.5 rounded-lg border border-[#262A30] bg-[#121417]/95 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8963E]/65 hover:bg-[#16191D] hover:shadow-[0_8px_22px_rgba(0,0,0,0.45),0_0_0_1px_rgba(200,150,62,0.12)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]"
          >
            {/* Detalhe lateral vertical de acento tático */}
            <span
              className="absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-r bg-[#262A30] transition-colors duration-200 group-hover:bg-[#C8963E]"
              aria-hidden="true"
            />

            {/* Ícone técnico */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#262A30] bg-[#0D0F12] text-[#C8963E] transition-colors duration-200 group-hover:border-[#C8963E]/45 group-hover:text-[#DFB15B]">
              {renderActionIcon(item.icon)}
            </div>

            {/* Texto do card */}
            <div className="min-w-0 flex-1 text-left">
              <span className="block font-[family-name:var(--font-tech)] text-[10px] font-semibold tracking-[0.18em] text-[#7D8590] uppercase transition-colors group-hover:text-[#C8963E]/90">
                {item.tag}
              </span>
              <span className="mt-0.5 block text-[14px] leading-snug font-semibold text-[#ECEFF4] transition-colors group-hover:text-white">
                {item.title}
              </span>
            </div>

            {/* Ícone de mira / seta à direita */}
            <div className="flex shrink-0 items-center gap-1 text-[#6E7681] transition-colors duration-200 group-hover:text-[#C8963E]">
              <ReticleIcon className="h-4 w-4 opacity-70 transition-transform duration-300 group-hover:rotate-45 group-hover:opacity-100" />
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
