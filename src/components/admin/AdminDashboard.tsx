import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ExternalLink,
  Inbox,
  Loader2,
  LogOut,
  RefreshCw,
  Users,
} from 'lucide-react'
import {
  deleteLeadTiro,
  fetchLeadsTiro,
  normalizeLeadStatus,
  supabase,
  updateLeadStatus,
  type LeadStatus,
  type LeadTiroRecord,
} from '../../lib/supabase'
import { navigateToRoute } from '../../utils/router'
import { ReticleIcon } from '../TacticalIcons'
import { LeadCard } from './LeadCard'

type StatusFilter = 'todos' | LeadStatus

interface AdminDashboardProps {
  userEmail?: string | null
}

const FILTER_TABS: { key: StatusFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'novo', label: 'Novos' },
  { key: 'em_atendimento', label: 'Em Atendimento' },
  { key: 'concluido', label: 'Concluídos' },
]

export function AdminDashboard({ userEmail }: AdminDashboardProps) {
  const [leads, setLeads] = useState<LeadTiroRecord[]>([])
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('todos')
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const loadLeads = useCallback(async (showFullLoader = false) => {
    if (showFullLoader) {
      setIsLoading(true)
    } else {
      setIsRefreshing(true)
    }
    setErrorMessage(null)

    const result = await fetchLeadsTiro()
    if (result.errorMessage) {
      setErrorMessage(result.errorMessage)
    } else {
      setLeads(result.data)
    }

    setIsLoading(false)
    setIsRefreshing(false)
  }, [])

  useEffect(() => {
    void loadLeads(true)
  }, [loadLeads])

  const counts = useMemo(() => {
    const summary = {
      todos: leads.length,
      novo: 0,
      em_atendimento: 0,
      concluido: 0,
    }

    for (const lead of leads) {
      const st = normalizeLeadStatus(lead.status)
      summary[st] += 1
    }

    return summary
  }, [leads])

  const filteredLeads = useMemo(() => {
    if (activeFilter === 'todos') return leads
    return leads.filter((lead) => normalizeLeadStatus(lead.status) === activeFilter)
  }, [leads, activeFilter])

  const handleStatusChange = async (id: string, nextStatus: LeadStatus) => {
    setUpdatingId(id)
    setErrorMessage(null)

    const previousLeads = leads
    setLeads((current) =>
      current.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    )

    const result = await updateLeadStatus(id, nextStatus)
    if (!result.ok) {
      setLeads(previousLeads)
      setErrorMessage(result.errorMessage ?? 'Erro ao atualizar status do lead.')
    }

    setUpdatingId(null)
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    setErrorMessage(null)

    const result = await deleteLeadTiro(id)
    if (!result.ok) {
      setErrorMessage(result.errorMessage ?? 'Erro ao excluir o lead.')
      setDeletingId(null)
      return
    }

    setLeads((current) => current.filter((item) => item.id !== id))
    setDeletingId(null)
  }

  const handleSignOut = async () => {
    if (!supabase) return
    setIsSigningOut(true)
    await supabase.auth.signOut()
    setIsSigningOut(false)
  }

  return (
    <div className="relative z-10 mx-auto min-h-dvh w-full max-w-[680px] px-4 py-6 sm:px-5 sm:py-8">
      {/* Cabeçalho do Painel */}
      <header className="relative rounded-xl border border-[#262A30] bg-[#121417]/95 p-4 shadow-[0_14px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-5">
        <span
          className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#C8963E]/55"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#C8963E]/55"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C] animate-laser-pulse" />
              <span className="font-[family-name:var(--font-tech)] text-[10.5px] font-bold tracking-[0.22em] text-[#C8963E] uppercase">
                PAINEL IAT • ALESSANDRO RODRIGUES
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <h1 className="font-[family-name:var(--font-display)] text-[1.5rem] leading-none font-bold tracking-[0.09em] text-[#F1F3F5] uppercase sm:text-[1.7rem]">
                CONTROLE DE LEADS
              </h1>

              {/* Contador total de contatos */}
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C8963E]/40 bg-[#0D0F12] px-2.5 py-1 font-[family-name:var(--font-tech)] text-[11.5px] font-bold tracking-[0.12em] text-[#DFB15B] uppercase">
                <Users className="h-3.5 w-3.5" />
                {counts.todos} {counts.todos === 1 ? 'contato' : 'contatos'}
              </span>
            </div>

            {userEmail ? (
              <p className="mt-1.5 text-[11.5px] text-[#7D8590]">
                Operador autenticado: <span className="text-[#B0B7C3]">{userEmail}</span>
              </p>
            ) : null}
          </div>

          {/* Ações do topo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadLeads(false)}
              disabled={isLoading || isRefreshing}
              title="Atualizar lista"
              aria-label="Atualizar lista de leads"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262A30] bg-[#0D0F12] text-[#B0B7C3] transition-colors hover:border-[#C8963E]/60 hover:text-[#DFB15B] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-[#C8963E]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => navigateToRoute('home')}
              title="Abrir página pública"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#262A30] bg-[#0D0F12] px-3 font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.12em] text-[#B0B7C3] uppercase transition-colors hover:border-[#C8963E]/60 hover:text-[#DFB15B] cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Site</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={isSigningOut}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#B91C1C]/50 bg-[#B91C1C]/12 px-3 font-[family-name:var(--font-tech)] text-[11.5px] font-bold tracking-[0.12em] text-[#FCA5A5] uppercase transition-colors hover:border-[#EF4444]/75 hover:bg-[#B91C1C]/25 hover:text-white cursor-pointer disabled:opacity-50"
            >
              {isSigningOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogOut className="h-3.5 w-3.5" />
              )}
              <span>Sair</span>
            </button>
          </div>
        </div>

        {/* Filtros rápidos por status */}
        <nav
          aria-label="Filtrar leads por status"
          className="mt-4 flex flex-wrap gap-2 border-t border-[#262A30]/90 pt-3.5"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.key
            const tabCount = counts[tab.key]

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-[family-name:var(--font-tech)] text-[12px] font-bold tracking-[0.1em] uppercase transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#C8963E] bg-[#C8963E]/16 text-[#F2C97D] shadow-[0_0_14px_rgba(200,150,62,0.12)]'
                    : 'border-[#262A30] bg-[#0D0F12] text-[#8A929E] hover:border-[#3A414C] hover:text-[#DDE2E8]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.2 text-[10.5px] ${
                    isSelected
                      ? 'bg-[#C8963E]/25 text-[#F6D697]'
                      : 'bg-[#171A1F] text-[#7D8590]'
                  }`}
                >
                  {tabCount}
                </span>
              </button>
            )
          })}
        </nav>
      </header>

      {/* Erro global de consulta / atualização */}
      {errorMessage ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/65 bg-[#B91C1C]/12 p-3.5 text-[13px] text-[#FCA5A5]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {/* Lista de Leads */}
      <main className="mt-4 space-y-3.5">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#262A30] bg-[#121417]/80 py-14 text-center">
            <ReticleIcon className="mb-3 h-7 w-7 animate-spin text-[#C8963E]" />
            <p className="font-[family-name:var(--font-tech)] text-[12.5px] font-semibold tracking-[0.18em] text-[#9DA5B1] uppercase">
              Carregando registros táticos...
            </p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#262A30] bg-[#121417]/80 px-5 py-14 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-[#262A30] bg-[#0D0F12] text-[#6E7681]">
              <Inbox className="h-5 w-5" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[1rem] font-semibold tracking-[0.09em] text-[#DDE2E8] uppercase">
              {activeFilter === 'todos'
                ? 'Nenhum contato recebido ainda'
                : 'Nenhum contato neste status'}
            </h2>
            <p className="mt-1 max-w-[320px] text-[12.5px] text-[#7D8590]">
              {activeFilter === 'todos'
                ? 'Assim que alguém preencher o formulário na página inicial, o lead aparecerá aqui automaticamente.'
                : 'Selecione outro filtro acima ou visualize todos os contatos registrados.'}
            </p>
            {activeFilter !== 'todos' ? (
              <button
                type="button"
                onClick={() => setActiveFilter('todos')}
                className="mt-4 rounded-md border border-[#C8963E]/55 bg-[#0D0F12] px-3.5 py-1.5 font-[family-name:var(--font-tech)] text-[11.5px] font-bold tracking-[0.12em] text-[#DFB15B] uppercase transition-colors hover:bg-[#171A1F] cursor-pointer"
              >
                Ver todos os contatos
              </button>
            ) : null}
          </div>
        ) : (
          filteredLeads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              isUpdating={updatingId === lead.id}
              isDeleting={deletingId === lead.id}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))
        )}
      </main>

      <footer className="mt-8 pb-4 text-center">
        <p className="font-[family-name:var(--font-tech)] text-[11px] font-semibold tracking-[0.18em] text-[#5B636E] uppercase">
          © Alessandro Rodrigues <span className="text-[#C8963E]">•</span> PAINEL IAT
        </p>
      </footer>
    </div>
  )
}
