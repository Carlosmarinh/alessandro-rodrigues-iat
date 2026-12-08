import { useState } from 'react'
import { Calendar, Loader2, MessageSquareText, Phone, Trash2 } from 'lucide-react'
import {
  normalizeLeadStatus,
  type LeadStatus,
  type LeadTiroRecord,
} from '../../lib/supabase'
import {
  formatDateTimePtBr,
  normalizeWhatsAppNumberForBrazil,
} from '../../utils/phoneMask'
import {
  PrecisionTargetIcon,
  SafetyShieldIcon,
  WhatsAppIcon,
} from '../TacticalIcons'

interface LeadCardProps {
  lead: LeadTiroRecord
  isUpdating: boolean
  isDeleting: boolean
  onStatusChange: (id: string, nextStatus: LeadStatus) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

const STATUS_META: Record<
  LeadStatus,
  {
    label: string
    badgeClass: string
    accentBarClass: string
    activeBtnClass: string
  }
> = {
  novo: {
    label: 'Novo',
    badgeClass: 'border-[#C8963E]/55 bg-[#C8963E]/15 text-[#E5B965]',
    accentBarClass: 'bg-[#C8963E]',
    activeBtnClass: 'border-[#C8963E]/70 bg-[#C8963E]/18 text-[#F2C97D]',
  },
  em_atendimento: {
    label: 'Em Atendimento',
    badgeClass: 'border-[#4E80A8]/60 bg-[#274866]/35 text-[#8EC5F0]',
    accentBarClass: 'bg-[#5A93C2]',
    activeBtnClass: 'border-[#5A93C2]/70 bg-[#274866]/45 text-[#9DD0F8]',
  },
  concluido: {
    label: 'Concluído',
    badgeClass: 'border-[#2E7D4F]/65 bg-[#1B4332]/45 text-[#6EE7A8]',
    accentBarClass: 'bg-[#34A867]',
    activeBtnClass: 'border-[#34A867]/70 bg-[#1B4332]/55 text-[#7CF0B3]',
  },
}

const STATUS_ORDER: LeadStatus[] = ['novo', 'em_atendimento', 'concluido']

export function LeadCard({
  lead,
  isUpdating,
  isDeleting,
  onStatusChange,
  onDelete,
}: LeadCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const currentStatus = normalizeLeadStatus(lead.status)
  const statusMeta = STATUS_META[currentStatus]

  const crValue = lead.possui_cr_armamento ?? lead.possui_cr ?? 'Não informado'
  const cleanPhone = normalizeWhatsAppNumberForBrazil(lead.whatsapp)
  const whatsappText = `Olá ${lead.nome_completo}, aqui é o Alessandro Rodrigues (IAT). Recebi sua solicitação sobre ${lead.modalidade} pelo site!`
  const whatsappUrl = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappText)}`
    : null

  return (
    <article className="relative overflow-hidden rounded-xl border border-[#262A30] bg-[#121417]/95 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.03)] transition-colors hover:border-[#323842] sm:p-5">
      {/* Barra lateral indicando status */}
      <span
        className={`absolute top-0 bottom-0 left-0 w-[3px] ${statusMeta.accentBarClass}`}
        aria-hidden="true"
      />

      {/* Topo: Nome + Data/Hora + Badge de Status */}
      <div className="flex flex-wrap items-start justify-between gap-2.5 pl-1">
        <div className="min-w-0 flex-1">
          <h3 className="font-[family-name:var(--font-display)] text-[1.1rem] leading-tight font-semibold tracking-[0.05em] text-[#F1F3F5] uppercase">
            {lead.nome_completo}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#8A929E]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C8963E]/80" />
              {formatDateTimePtBr(lead.created_at)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#B0B7C3]">
              <Phone className="h-3.5 w-3.5 text-[#6E7681]" />
              {lead.whatsapp}
            </span>
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-2.5 py-1 font-[family-name:var(--font-tech)] text-[11px] font-bold tracking-[0.14em] uppercase ${statusMeta.badgeClass}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.accentBarClass}`} />
          {statusMeta.label}
        </span>
      </div>

      {/* Tags de informação: Modalidade e CR/Armamento */}
      <div className="mt-3.5 flex flex-wrap gap-2 pl-1">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262A30] bg-[#0D0F12] px-2.5 py-1 text-[12px] font-medium text-[#DDE2E8]">
          <PrecisionTargetIcon className="h-3.5 w-3.5 text-[#C8963E]" />
          <span>{lead.modalidade}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262A30] bg-[#0D0F12] px-2.5 py-1 text-[12px] font-medium text-[#B0B7C3]">
          <SafetyShieldIcon className="h-3.5 w-3.5 text-[#C8963E]/85" />
          <span>
            <strong className="font-semibold text-[#8A929E]">CR / Armamento:</strong> {crValue}
          </span>
        </span>
      </div>

      {/* Mensagem enviada pelo cliente */}
      <div className="mt-3.5 pl-1">
        <div className="rounded-lg border border-[#262A30]/90 bg-[#0D0F12] px-3.5 py-2.5">
          <div className="mb-1 flex items-center gap-1.5 font-[family-name:var(--font-tech)] text-[10px] font-semibold tracking-[0.18em] text-[#6E7681] uppercase">
            <MessageSquareText className="h-3 w-3 text-[#C8963E]/75" />
            <span>Mensagem / Objetivo</span>
          </div>
          {lead.mensagem && lead.mensagem.trim() ? (
            <p className="text-[13px] leading-relaxed whitespace-pre-wrap text-[#D5DAE1]">
              {lead.mensagem}
            </p>
          ) : (
            <p className="text-[12.5px] italic text-[#5B636E]">
              Nenhuma mensagem adicional enviada pelo interessado.
            </p>
          )}
        </div>
      </div>

      {/* Seletor rápido de Status */}
      <div className="mt-4 border-t border-[#262A30]/85 pt-3.5 pl-1">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-[family-name:var(--font-tech)] text-[10.5px] font-semibold tracking-[0.18em] text-[#7D8590] uppercase">
            Atualizar Status
          </span>
          {isUpdating ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#C8963E]">
              <Loader2 className="h-3 w-3 animate-spin" />
              Salvando...
            </span>
          ) : null}
        </div>

        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Alterar status do lead">
          {STATUS_ORDER.map((statusKey) => {
            const isActive = currentStatus === statusKey
            const meta = STATUS_META[statusKey]
            return (
              <button
                key={statusKey}
                type="button"
                disabled={isUpdating || isDeleting}
                onClick={() => {
                  if (!isActive) {
                    void onStatusChange(lead.id, statusKey)
                  }
                }}
                className={`rounded-md border px-2 py-2 font-[family-name:var(--font-tech)] text-[11.5px] font-bold tracking-[0.08em] uppercase transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive
                    ? meta.activeBtnClass
                    : 'border-[#262A30] bg-[#0D0F12] text-[#8A929E] hover:border-[#3A414C] hover:text-[#DDE2E8]'
                }`}
              >
                {meta.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Ações rápidas: Chamar no WhatsApp + Excluir com confirmação */}
      <div className="mt-3 pl-1">
        {confirmingDelete ? (
          <div className="flex flex-col gap-2 rounded-lg border border-[#B91C1C]/65 bg-[#B91C1C]/12 p-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12.5px] font-medium text-[#FCA5A5]">
              Excluir permanentemente o contato de <strong>{lead.nome_completo}</strong>?
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setConfirmingDelete(false)}
                className="rounded-md border border-[#262A30] bg-[#0D0F12] px-3 py-1.5 text-[12px] font-semibold text-[#B0B7C3] transition-colors hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => void onDelete(lead.id)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#EF4444]/60 bg-[#B91C1C] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#DC2626] disabled:opacity-65 cursor-pointer"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Excluindo...
                  </>
                ) : (
                  <>
                    <Trash2 className="h-3.5 w-3.5" />
                    Confirmar
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="metallic-sheen flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5BC6E]/55 bg-gradient-to-b from-[#D9A74B] via-[#C8963E] to-[#A97B2B] px-4 py-2.5 text-[#08090A] shadow-[0_6px_18px_rgba(200,150,62,0.18)] transition-all hover:brightness-105"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="font-[family-name:var(--font-display)] text-[13.5px] font-bold tracking-[0.1em] uppercase">
                  Chamar no WhatsApp
                </span>
              </a>
            ) : (
              <div className="flex flex-1 items-center justify-center rounded-lg border border-[#262A30] bg-[#0D0F12] px-4 py-2.5 text-[12px] text-[#6E7681]">
                Telefone inválido para WhatsApp
              </div>
            )}

            <button
              type="button"
              disabled={isUpdating || isDeleting}
              onClick={() => setConfirmingDelete(true)}
              aria-label={`Excluir lead de ${lead.nome_completo}`}
              title="Excluir lead"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#262A30] bg-[#0D0F12] px-3.5 py-2.5 text-[12px] font-semibold text-[#9DA5B1] transition-colors hover:border-[#B91C1C]/70 hover:bg-[#B91C1C]/15 hover:text-[#FCA5A5] cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline font-[family-name:var(--font-tech)] tracking-[0.1em] uppercase">
                Excluir
              </span>
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
