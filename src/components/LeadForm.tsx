import { useState, type FormEvent } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, RotateCcw, Send } from 'lucide-react'
import {
  CR_ARMAMENTO_OPTIONS,
  MODALIDADE_OPTIONS,
  buildWhatsAppUrl,
} from '../config/contact'
import { submitLeadTiro } from '../lib/supabase'
import { formatBrazilianPhone, isValidBrazilianPhone } from '../utils/phoneMask'
import { ReticleIcon, WhatsAppIcon } from './TacticalIcons'

interface FormState {
  nomeCompleto: string
  whatsapp: string
  modalidade: string
  possuiCrArmamento: string
  mensagem: string
}

const INITIAL_FORM: FormState = {
  nomeCompleto: '',
  whatsapp: '',
  modalidade: MODALIDADE_OPTIONS[0],
  possuiCrArmamento: CR_ARMAMENTO_OPTIONS[1],
  mensagem: '',
}

function buildLeadWhatsAppMessage(data: FormState): string {
  const lines = [
    'Olá Alessandro! Acabei de enviar uma solicitação pelo seu link da bio:',
    '',
    `• Nome: ${data.nomeCompleto.trim()}`,
    `• WhatsApp: ${data.whatsapp.trim()}`,
    `• Modalidade: ${data.modalidade}`,
    `• CR / Armamento próprio: ${data.possuiCrArmamento}`,
  ]

  if (data.mensagem.trim()) {
    lines.push(`• Objetivo: ${data.mensagem.trim()}`)
  }

  return lines.join('\n')
}

export function LeadForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedData, setSubmittedData] = useState<FormState | null>(null)

  const handlePhoneChange = (value: string) => {
    setForm((prev) => ({ ...prev, whatsapp: formatBrazilianPhone(value) }))
    if (validationError) setValidationError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setValidationError(null)
    setSubmitError(null)

    if (!form.nomeCompleto.trim() || form.nomeCompleto.trim().length < 3) {
      setValidationError('Informe seu nome completo para continuar.')
      return
    }

    if (!isValidBrazilianPhone(form.whatsapp)) {
      setValidationError('Informe um número de WhatsApp / Telefone válido com DDD.')
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitLeadTiro({
        nome_completo: form.nomeCompleto,
        whatsapp: form.whatsapp,
        modalidade: form.modalidade,
        possui_cr_armamento: form.possuiCrArmamento,
        mensagem: form.mensagem,
        origem: 'link_bio',
      })

      if (!result.ok) {
        setSubmitError(
          result.errorMessage ??
            'Erro ao registrar solicitação. Tente novamente ou envie pelo WhatsApp.'
        )
        return
      }

      setSubmittedData({ ...form })
      setForm(INITIAL_FORM)
    } catch {
      setSubmitError(
        'Falha de conexão ao enviar sua solicitação. Você pode tentar novamente ou enviar direto pelo WhatsApp.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmittedData(null)
    setSubmitError(null)
    setValidationError(null)
  }

  return (
    <section
      id="solicitar-contato"
      aria-labelledby="lead-form-title"
      className="relative rounded-xl border border-[#262A30] bg-[#121417]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.03)]"
    >
      {/* Cantoneiras ópticas no container */}
      <span
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#C8963E]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#C8963E]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#C8963E]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[#C8963E]/55"
        aria-hidden="true"
      />

      {/* Cabeçalho da seção */}
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#262A30]/90 pb-3.5">
        <div>
          <span className="font-[family-name:var(--font-tech)] text-[10px] font-semibold tracking-[0.22em] text-[#C8963E] uppercase">
            CONTATO DIRETO • ATENDIMENTO PERSONALIZADO
          </span>
          <h2
            id="lead-form-title"
            className="mt-1 font-[family-name:var(--font-display)] text-[1.2rem] font-bold tracking-[0.09em] text-[#F1F3F5] uppercase"
          >
            SOLICITAR CONTATO / ORÇAMENTO
          </h2>
        </div>
        <ReticleIcon className="mt-1 h-5 w-5 shrink-0 text-[#C8963E]/80" />
      </div>

      {/* Estado de confirmação pós-envio */}
      {submittedData ? (
        <div
          role="status"
          aria-live="polite"
          className="space-y-4 py-1"
        >
          <div className="rounded-lg border border-[#C8963E]/45 bg-[#0D0F12] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C8963E]/40 bg-[#C8963E]/12 text-[#DFB15B]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-tech)] text-[11px] font-bold tracking-[0.2em] text-[#DFB15B] uppercase">
                  REGISTRO CONFIRMADO
                </p>
                <p className="mt-1 text-[14px] leading-relaxed font-medium text-[#ECEFF4]">
                  Solicitação registrada com sucesso. Em breve entrarei em contato.
                </p>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[#262A30] pt-3 text-[11.5px]">
              <div>
                <span className="block font-[family-name:var(--font-tech)] tracking-[0.14em] text-[#6E7681] uppercase">
                  Solicitante
                </span>
                <span className="font-medium text-[#D5DAE1]">{submittedData.nomeCompleto}</span>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-tech)] tracking-[0.14em] text-[#6E7681] uppercase">
                  Modalidade
                </span>
                <span className="font-medium text-[#D5DAE1]">{submittedData.modalidade}</span>
              </div>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(buildLeadWhatsAppMessage(submittedData))}
            target="_blank"
            rel="noopener noreferrer"
            className="metallic-card-sheen flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#C8963E]/65 bg-[#C8963E]/12 px-4 py-3.5 text-[#F2C97D] transition-all duration-200 hover:bg-[#C8963E]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="font-[family-name:var(--font-display)] text-[13.5px] font-semibold tracking-[0.1em] uppercase">
              ENVIAR DADOS NO WHATSAPP AGORA
            </span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="flex w-full items-center justify-center gap-1.5 py-1.5 text-[12px] font-medium text-[#7D8590] transition-colors hover:text-[#C8963E] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Enviar nova solicitação
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          {/* Nome Completo */}
          <div>
            <label
              htmlFor="nomeCompleto"
              className="mb-1.5 flex items-center justify-between font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.14em] text-[#B0B7C3] uppercase"
            >
              <span>Nome Completo</span>
              <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              id="nomeCompleto"
              name="nomeCompleto"
              type="text"
              required
              autoComplete="name"
              placeholder="Seu nome completo"
              value={form.nomeCompleto}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, nomeCompleto: e.target.value }))
                if (validationError) setValidationError(null)
              }}
              className="w-full rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-3 text-[14px] text-[#ECEFF4] placeholder-[#5B636E] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
            />
          </div>

          {/* WhatsApp / Telefone */}
          <div>
            <label
              htmlFor="whatsapp"
              className="mb-1.5 flex items-center justify-between font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.14em] text-[#B0B7C3] uppercase"
            >
              <span>WhatsApp / Telefone</span>
              <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="(00) 00000-0000"
              value={form.whatsapp}
              onChange={(e) => handlePhoneChange(e.target.value)}
              maxLength={15}
              className="w-full rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-3 text-[14px] text-[#ECEFF4] placeholder-[#5B636E] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
            />
          </div>

          {/* Modalidade de Interesse */}
          <div>
            <label
              htmlFor="modalidade"
              className="mb-1.5 block font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.14em] text-[#B0B7C3] uppercase"
            >
              Modalidade de Interesse
            </label>
            <select
              id="modalidade"
              name="modalidade"
              value={form.modalidade}
              onChange={(e) => setForm((prev) => ({ ...prev, modalidade: e.target.value }))}
              className="tactical-select w-full rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-3 text-[14px] text-[#ECEFF4] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
            >
              {MODALIDADE_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0D0F12] text-[#ECEFF4]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Possui CR / Armamento próprio? */}
          <div>
            <label
              htmlFor="possuiCrArmamento"
              className="mb-1.5 block font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.14em] text-[#B0B7C3] uppercase"
            >
              Possui CR / Armamento próprio?
            </label>
            <select
              id="possuiCrArmamento"
              name="possuiCrArmamento"
              value={form.possuiCrArmamento}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, possuiCrArmamento: e.target.value }))
              }
              className="tactical-select w-full rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-3 text-[14px] text-[#ECEFF4] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
            >
              {CR_ARMAMENTO_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0D0F12] text-[#ECEFF4]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Mensagem / Objetivo */}
          <div>
            <label
              htmlFor="mensagem"
              className="mb-1.5 flex items-center justify-between font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.14em] text-[#B0B7C3] uppercase"
            >
              <span>Mensagem / Objetivo</span>
              <span className="text-[10px] font-medium tracking-[0.12em] text-[#6E7681]">
                OPCIONAL
              </span>
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={3}
              placeholder="Conte brevemente sua experiência atual ou o que busca evoluir..."
              value={form.mensagem}
              onChange={(e) => setForm((prev) => ({ ...prev, mensagem: e.target.value }))}
              className="w-full resize-none rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#ECEFF4] placeholder-[#5B636E] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
            />
          </div>

          {/* Alerta de validação em vermelho tático #B91C1C */}
          {validationError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/65 bg-[#B91C1C]/12 px-3.5 py-2.5 text-[12.5px] text-[#FCA5A5]"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
              <span>{validationError}</span>
            </div>
          ) : null}

          {/* Alerta de erro de envio + fallback WhatsApp */}
          {submitError ? (
            <div
              role="alert"
              className="space-y-2.5 rounded-lg border border-[#B91C1C]/65 bg-[#B91C1C]/12 p-3.5 text-[12.5px] text-[#FCA5A5]"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                <span>{submitError}</span>
              </div>
              <a
                href={buildWhatsAppUrl(buildLeadWhatsAppMessage(form))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md border border-[#C8963E]/60 bg-[#0D0F12] px-3 py-2 text-[12px] font-semibold tracking-[0.08em] text-[#DFB15B] uppercase transition-colors hover:bg-[#171A1F]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Enviar estes dados via WhatsApp
              </a>
            </div>
          ) : null}

          {/* Botão de envio */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="metallic-sheen mt-1 flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#C8963E]/70 bg-gradient-to-b from-[#23272F] to-[#16191E] px-5 py-3.5 text-[#F1F3F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 hover:border-[#DFB15B] hover:from-[#2B303A] hover:to-[#1B1F26] hover:text-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-[#C8963E]" />
                <span className="font-[family-name:var(--font-display)] text-[14.5px] font-semibold tracking-[0.12em] uppercase">
                  Enviando...
                </span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 text-[#C8963E]" />
                <span className="font-[family-name:var(--font-display)] text-[14.5px] font-semibold tracking-[0.12em] uppercase">
                  ENVIAR SOLICITAÇÃO
                </span>
              </>
            )}
          </button>
        </form>
      )}
    </section>
  )
}
