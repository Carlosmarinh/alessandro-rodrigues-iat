import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('seu-projeto.supabase.co') &&
    !supabaseAnonKey.includes('sua-chave-anon')
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

export type LeadStatus = 'novo' | 'em_atendimento' | 'concluido'

export interface LeadTiroPayload {
  nome_completo: string
  whatsapp: string
  modalidade: string
  possui_cr_armamento: string
  mensagem: string | null
  origem?: string
}

export interface LeadTiroRecord {
  id: string
  created_at: string
  nome_completo: string
  whatsapp: string
  modalidade: string
  possui_cr_armamento?: string | null
  possui_cr?: string | null
  mensagem?: string | null
  status?: LeadStatus | string | null
  origem?: string | null
}

export interface SubmitLeadResult {
  ok: boolean
  errorMessage?: string
}

export function normalizeLeadStatus(status?: string | null): LeadStatus {
  if (status === 'em_atendimento' || status === 'concluido') {
    return status
  }
  return 'novo'
}

export async function submitLeadTiro(payload: LeadTiroPayload): Promise<SubmitLeadResult> {
  if (!supabase) {
    return {
      ok: false,
      errorMessage:
        'Integração Supabase pendente de configuração (defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env). Você ainda pode enviar seus dados diretamente pelo WhatsApp abaixo.',
    }
  }

  const { error } = await supabase.from('leads_tiro').insert([
    {
      nome_completo: payload.nome_completo.trim(),
      whatsapp: payload.whatsapp.trim(),
      modalidade: payload.modalidade,
      possui_cr_armamento: payload.possui_cr_armamento,
      mensagem: payload.mensagem?.trim() || null,
      origem: payload.origem ?? 'link_bio',
    },
  ])

  if (error) {
    return {
      ok: false,
      errorMessage:
        'Não foi possível registrar sua solicitação no servidor agora. Tente novamente ou envie direto pelo WhatsApp.',
    }
  }

  return { ok: true }
}

export async function fetchLeadsTiro(): Promise<{
  data: LeadTiroRecord[]
  errorMessage?: string
}> {
  if (!supabase) {
    return {
      data: [],
      errorMessage: 'Supabase não configurado nas variáveis de ambiente.',
    }
  }

  const { data, error } = await supabase
    .from('leads_tiro')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return {
      data: [],
      errorMessage:
        'Não foi possível carregar os leads. Verifique se as políticas RLS de SELECT estão ativas no Supabase.',
    }
  }

  return { data: (data ?? []) as LeadTiroRecord[] }
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<SubmitLeadResult> {
  if (!supabase) {
    return { ok: false, errorMessage: 'Supabase não configurado.' }
  }

  const { error } = await supabase
    .from('leads_tiro')
    .update({ status })
    .eq('id', id)

  if (error) {
    return {
      ok: false,
      errorMessage:
        'Falha ao atualizar status. Verifique se a coluna "status" e a política RLS de UPDATE foram aplicadas.',
    }
  }

  return { ok: true }
}

export async function deleteLeadTiro(id: string): Promise<SubmitLeadResult> {
  if (!supabase) {
    return { ok: false, errorMessage: 'Supabase não configurado.' }
  }

  const { error } = await supabase.from('leads_tiro').delete().eq('id', id)

  if (error) {
    return {
      ok: false,
      errorMessage:
        'Falha ao excluir lead. Verifique se a política RLS de DELETE está habilitada no Supabase.',
    }
  }

  return { ok: true }
}
