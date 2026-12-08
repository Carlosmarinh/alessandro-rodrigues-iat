import { createClient, type SupabaseClient } from '@supabase/supabase-js'

function cleanEnvValue(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/^["']|["']$/g, '').trim()
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

const rawSupabaseUrl = cleanEnvValue(import.meta.env.VITE_SUPABASE_URL)
const rawSupabaseAnonKey = cleanEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY)

let supabaseInstance: SupabaseClient | null = null
let configError: string | null = null

const hasPlaceholder =
  rawSupabaseUrl.includes('seu-projeto.supabase.co') ||
  rawSupabaseAnonKey.includes('sua-chave-anon')

if (!rawSupabaseUrl || !rawSupabaseAnonKey || hasPlaceholder) {
  configError =
    'Integração Supabase pendente de configuração (defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY).'
} else if (!isValidHttpUrl(rawSupabaseUrl)) {
  configError =
    'A variável VITE_SUPABASE_URL está em formato inválido. Ela deve ser uma URL completa começando com https:// (ex.: https://seu-id.supabase.co).'
} else {
  try {
    supabaseInstance = createClient(rawSupabaseUrl, rawSupabaseAnonKey)
  } catch {
    supabaseInstance = null
    configError =
      'Não foi possível inicializar o cliente Supabase. Verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.'
  }
}

export const supabase: SupabaseClient | null = supabaseInstance
export const isSupabaseConfigured = Boolean(supabaseInstance)
export const supabaseConfigError = configError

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
        supabaseConfigError ??
        'Integração Supabase indisponível no momento. Você ainda pode enviar seus dados diretamente pelo WhatsApp abaixo.',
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
      errorMessage:
        supabaseConfigError ?? 'Supabase não configurado nas variáveis de ambiente.',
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
    return {
      ok: false,
      errorMessage: supabaseConfigError ?? 'Supabase não configurado.',
    }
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
    return {
      ok: false,
      errorMessage: supabaseConfigError ?? 'Supabase não configurado.',
    }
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
