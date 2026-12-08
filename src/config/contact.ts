export const WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ||
  '5500000000000'

export const INSTAGRAM_URL =
  (import.meta.env.VITE_INSTAGRAM_URL as string | undefined) ||
  'https://instagram.com/'

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const PRIMARY_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá Alessandro, vim pelo seu perfil e gostaria de informações sobre instrução e treinamento de tiro'
)

export interface SecondaryActionItem {
  id: string
  title: string
  tag: string
  message: string
  icon: 'shield' | 'target' | 'timer'
}

export const SECONDARY_ACTIONS: SecondaryActionItem[] = [
  {
    id: 'iniciacao',
    title: 'Iniciação e Manuseio Seguro',
    tag: 'FUNDAMENTOS • SEGURANÇA',
    message:
      'Olá Alessandro! Tenho interesse em Iniciação e Manuseio Seguro. Gostaria de saber como funcionam as aulas, horários disponíveis e valores.',
    icon: 'shield',
  },
  {
    id: 'esportivo',
    title: 'Treinamento de Tiro Esportivo (IPSC / Precisão)',
    tag: 'ALTA PERFORMANCE • IPSC',
    message:
      'Olá Alessandro! Gostaria de informações sobre o Treinamento de Tiro Esportivo (IPSC / Precisão) para evoluir minha técnica e performance.',
    icon: 'target',
  },
  {
    id: 'clinicas',
    title: 'Clínicas, Cursos e Aperfeiçoamento',
    tag: 'EVOLUÇÃO TÉCNICA • TURMAS',
    message:
      'Olá Alessandro! Quero saber sobre a agenda de Clínicas, Cursos e Aperfeiçoamento técnico.',
    icon: 'timer',
  },
]

export const MODALIDADE_OPTIONS = [
  'Iniciação ao Tiro',
  'Treinamento Tiro Esportivo',
  'Aperfeiçoamento Técnico',
  'Cursos / Outros',
] as const

export const CR_ARMAMENTO_OPTIONS = [
  'Sim',
  'Não / Iniciante',
  'Em processo',
] as const

export type ModalidadeOption = (typeof MODALIDADE_OPTIONS)[number]
export type CrArmamentoOption = (typeof CR_ARMAMENTO_OPTIONS)[number]
