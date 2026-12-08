export function HeroHeader() {
  return (
    <header className="relative flex flex-col items-center text-center pt-4 pb-2">
      {/* Linha superior estilo telemetria discreta */}
      <div
        className="mb-5 flex w-full items-center justify-between px-1 font-[family-name:var(--font-tech)] text-[10px] font-semibold tracking-[0.22em] text-[#6E7681] uppercase select-none"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C] animate-laser-pulse" />
          SISTEMA ATIVO
        </span>
        <span>IAT // 001</span>
      </div>

      {/* Foto de perfil circular com anel metálico e retícula de mira óptica */}
      <div className="relative mb-5 flex items-center justify-center">
        {/* Glow sutil de latão por trás do avatar */}
        <div
          className="pointer-events-none absolute h-36 w-36 rounded-full bg-[#C8963E]/12 blur-2xl"
          aria-hidden="true"
        />

        {/* Anel externo estilo retícula de mira com marcações angulares */}
        <svg
          viewBox="0 0 180 180"
          className="pointer-events-none h-[156px] w-[156px] text-[#C8963E]"
          aria-hidden="true"
        >
          {/* Arco graduado externo lento */}
          <g className="origin-center animate-reticle-slow">
            <circle
              cx="90"
              cy="90"
              r="84"
              fill="none"
              stroke="#262A30"
              strokeWidth="1"
              strokeDasharray="18 8 4 8"
            />
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="#C8963E"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="34 26"
            />
          </g>

          {/* Pontos cardeais da mira óptica (0°, 90°, 180°, 270°) */}
          <line x1="90" y1="2" x2="90" y2="15" stroke="#C8963E" strokeWidth="1.8" />
          <line x1="90" y1="165" x2="90" y2="178" stroke="#C8963E" strokeWidth="1.8" />
          <line x1="2" y1="90" x2="15" y2="90" stroke="#C8963E" strokeWidth="1.8" />
          <line x1="165" y1="90" x2="178" y2="90" stroke="#C8963E" strokeWidth="1.8" />

          {/* Micro-ticks intermediários (45°) */}
          <line x1="30" y1="30" x2="36" y2="36" stroke="#525A65" strokeWidth="1.2" />
          <line x1="150" y1="30" x2="144" y2="36" stroke="#525A65" strokeWidth="1.2" />
          <line x1="30" y1="150" x2="36" y2="144" stroke="#525A65" strokeWidth="1.2" />
          <line x1="150" y1="150" x2="144" y2="144" stroke="#525A65" strokeWidth="1.2" />
        </svg>

        {/* Moldura metálica escovada + foto circular */}
        <div className="absolute flex h-[126px] w-[126px] items-center justify-center rounded-full bg-gradient-to-b from-[#454C56] via-[#1C2026] to-[#C8963E]/70 p-[2.5px] shadow-[0_12px_36px_rgba(0,0,0,0.75)]">
          <div className="h-full w-full overflow-hidden rounded-full bg-[#121417] ring-1 ring-inset ring-black/60">
            <img
              src={`${import.meta.env.BASE_URL}alessandro-avatar.jpg`}
              alt="Alessandro Rodrigues — Instrutor de Armamento e Tiro (IAT)"
              className="h-full w-full scale-[1.18] object-cover object-[50%_18%] contrast-[1.04] brightness-[0.96]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Ponto focal vermelho laser discreto na base do anel */}
        <span
          className="absolute bottom-[12px] h-2 w-2 rounded-full bg-[#B91C1C] ring-2 ring-[#08090A] animate-laser-pulse"
          aria-hidden="true"
        />
      </div>

      {/* Badge acima do nome */}
      <div className="mb-2.5 inline-flex items-center gap-2 rounded-sm border border-[#C8963E]/35 bg-[#121417]/95 px-3 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
        <span className="font-[family-name:var(--font-tech)] text-[11px] font-bold tracking-[0.24em] text-[#DFB15B] uppercase">
          CREDENCIADO • IAT
        </span>
      </div>

      {/* Título principal */}
      <h1 className="font-[family-name:var(--font-display)] text-[2rem] leading-[1.08] font-bold tracking-[0.09em] uppercase sm:text-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#E9ECEF] to-[#A6AEBA] bg-clip-text text-transparent">
        ALESSANDRO RODRIGUES
      </h1>

      {/* Subtítulo */}
      <p className="mt-2 font-[family-name:var(--font-tech)] text-[13.5px] font-semibold tracking-[0.08em] text-[#C8963E] uppercase">
        Instrutor de Armamento e Tiro <span className="text-[#4B535E]">|</span> Treinador de Tiro Esportivo
      </p>

      {/* Frase de impacto */}
      <p className="mt-3 max-w-[390px] text-[13.5px] leading-relaxed text-[#9DA5B1]">
        &ldquo;Precisão, segurança absoluta e evolução técnica no manuseio e no tiro esportivo.&rdquo;
      </p>
    </header>
  )
}
