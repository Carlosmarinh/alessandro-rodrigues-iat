import {
  PrecisionTargetIcon,
  SafetyShieldIcon,
  ShotTimerIcon,
} from './TacticalIcons'

const PILLARS = [
  {
    id: 'seguranca',
    label: 'Segurança',
    sublabel: 'Protocolo rígido',
    Icon: SafetyShieldIcon,
  },
  {
    id: 'tecnica',
    label: 'Técnica',
    sublabel: 'Fundamentos sólidos',
    Icon: PrecisionTargetIcon,
  },
  {
    id: 'performance',
    label: 'Performance',
    sublabel: 'Evolução mensurável',
    Icon: ShotTimerIcon,
  },
] as const

export function PillarsSection() {
  return (
    <section aria-label="Pilares do treinamento" className="grid grid-cols-3 gap-2.5">
      {PILLARS.map(({ id, label, sublabel, Icon }) => (
        <div
          key={id}
          className="group relative flex flex-col items-center rounded-lg border border-[#262A30] bg-[#121417]/90 px-2.5 py-3.5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-colors duration-200 hover:border-[#C8963E]/45"
        >
          {/* Cantoneiras minimalistas estilo mira óptica */}
          <span
            className="pointer-events-none absolute top-1.5 left-1.5 h-1.5 w-1.5 border-t border-l border-[#C8963E]/45"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-1.5 bottom-1.5 h-1.5 w-1.5 border-r border-b border-[#C8963E]/45"
            aria-hidden="true"
          />

          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md border border-[#262A30] bg-[#0D0F12] text-[#C8963E] transition-colors group-hover:border-[#C8963E]/45 group-hover:text-[#DFB15B]">
            <Icon className="h-[18px] w-[18px]" />
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[0.11em] text-[#ECEFF4] uppercase">
            {label}
          </h2>
          <p className="mt-0.5 text-[10.5px] leading-tight text-[#7D8590]">
            {sublabel}
          </p>
        </div>
      ))}
    </section>
  )
}
