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

export interface LeadTiroPayload {
  nome_completo: string
  whatsapp: string
  modalidade: string
  possui_cr_armamento: string
  mensagem: string | null
  origem?: string
}

export interface SubmitLeadResult {
  ok: boolean
  errorMessage?: string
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
