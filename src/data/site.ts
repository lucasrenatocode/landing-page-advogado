/**
 * Dados confirmados da cliente. Nada além disto deve ser publicado
 * sem confirmação (nem OAB, nem endereço, nem especialidades).
 */

const WHATSAPP_NUMBER = '5581998498999'

export const WHATSAPP_MESSAGE =
  'Olá, Camila! Conheci seu trabalho pelo site e gostaria de obter informações sobre atendimento jurídico.'

export const site = {
  name: 'Camila Soares',
  role: 'Advogada',
  brand: 'Camila Soares — Advocacia e Consultoria Jurídica',
  tagline: 'Advocacia e Consultoria Jurídica',
  whatsapp: {
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    // Formatado a partir do link informado (5581998498999). Ver observação no relatório de entrega.
    display: '+55 81 99849-8999',
  },
  instagram: {
    href: 'https://www.instagram.com/camilamonike/',
    handle: '@camilamonike',
  },
} as const

export type PracticeArea = { title: string; description: string }

/**
 * ÁREAS DE ATUAÇÃO — preencher somente com áreas confirmadas pela advogada.
 * Enquanto a lista estiver vazia, a seção mostra o estado "em breve",
 * sem publicar nenhuma especialidade fictícia.
 *
 * Exemplo de formato:
 *   { title: 'Nome da área', description: 'Descrição curta e informativa.' }
 */
export const practiceAreas: PracticeArea[] = []

export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Abordagem', href: '#abordagem' },
  { label: 'Contato', href: '#contato' },
] as const
