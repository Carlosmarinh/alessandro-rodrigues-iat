import { INSTAGRAM_URL, PRIMARY_WHATSAPP_URL } from '../config/contact'
import { InstagramIcon, WhatsAppIcon } from './TacticalIcons'

export function Footer() {
  return (
    <footer className="mt-8 pb-6 text-center">
      <div className="mb-4 flex items-center justify-center gap-3">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram de Alessandro Rodrigues"
          className="inline-flex items-center gap-2 rounded-md border border-[#262A30] bg-[#121417] px-3.5 py-2 text-[12px] font-medium text-[#B0B7C3] transition-all duration-200 hover:border-[#C8963E]/60 hover:text-[#DFB15B]"
        >
          <InstagramIcon className="h-4 w-4" />
          <span className="font-[family-name:var(--font-tech)] font-semibold tracking-[0.12em] uppercase">
            Instagram
          </span>
        </a>

        <a
          href={PRIMARY_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp de Alessandro Rodrigues"
          className="inline-flex items-center gap-2 rounded-md border border-[#262A30] bg-[#121417] px-3.5 py-2 text-[12px] font-medium text-[#B0B7C3] transition-all duration-200 hover:border-[#C8963E]/60 hover:text-[#DFB15B]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="font-[family-name:var(--font-tech)] font-semibold tracking-[0.12em] uppercase">
            WhatsApp
          </span>
        </a>
      </div>

      <p className="font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.18em] text-[#6E7681] uppercase">
        © Alessandro Rodrigues <span className="text-[#C8963E]">•</span> IAT
      </p>
    </footer>
  )
}
