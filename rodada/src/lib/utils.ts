import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCPF(value: string) {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export function formatCNPJ(value: string) {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2')
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
  }
  return digits.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
}

export function formatCEP(value: string) {
  return value.replace(/\D/g, '').replace(/(\d{5})(\d{3})/, '$1-$2')
}

export function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('pt-BR')
}

export function formatDateTime(date: Date | string) {
  return new Date(date).toLocaleString('pt-BR')
}

export const ROUND_STATUS_LABELS: Record<string, string> = {
  RASCUNHO: 'Rascunho',
  EM_PREPARACAO: 'Em Preparação',
  PUBLICADA: 'Publicada',
  EM_ANDAMENTO: 'Em Andamento',
  ENCERRADA: 'Encerrada',
  CANCELADA: 'Cancelada',
}

export const ROUND_STATUS_COLORS: Record<string, string> = {
  RASCUNHO: 'bg-gray-100 text-gray-700',
  EM_PREPARACAO: 'bg-yellow-100 text-yellow-800',
  PUBLICADA: 'bg-blue-100 text-blue-800',
  EM_ANDAMENTO: 'bg-green-100 text-green-800',
  ENCERRADA: 'bg-purple-100 text-purple-800',
  CANCELADA: 'bg-red-100 text-red-800',
}

export const APPOINTMENT_STATUS_LABELS: Record<string, string> = {
  CONFIRMADO: 'Confirmado',
  CANCELADO: 'Cancelado',
  REALIZADO: 'Realizado',
  NAO_COMPARECEU: 'Não Compareceu',
  PENDENTE: 'Pendente',
}

export const PARTICIPATION_TYPE_LABELS: Record<string, string> = {
  COMPRADOR: 'Comprador',
  FORNECEDOR: 'Fornecedor',
  PATROCINADOR: 'Patrocinador',
  APOIADOR: 'Apoiador',
  CONVIDADO: 'Convidado',
  FACILITADOR: 'Facilitador',
  ORGANIZADOR: 'Organizador',
}

export const COMPANY_TYPE_LABELS: Record<string, string> = {
  MEI: 'MEI',
  ME: 'ME',
  EPP: 'EPP',
  MEDIO_PORTE: 'Médio Porte',
  GRANDE_PORTE: 'Grande Porte',
  MULTINACIONAL: 'Multinacional',
  OUTRO: 'Outro',
}

export const ITEM_TYPE_LABELS: Record<string, string> = {
  MATERIAL: 'Material',
  SERVICO: 'Serviço',
}

export const BOOK_STATUS_LABELS: Record<string, string> = {
  RASCUNHO: 'Rascunho',
  EM_REVISAO: 'Em Revisão',
  APROVADO: 'Aprovado',
  PUBLICADO: 'Publicado',
}

export async function fetchCEP(cep: string) {
  const digits = cep.replace(/\D/g, '')
  if (digits.length !== 8) return null
  try {
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`)
    const data = await res.json()
    if (data.erro) return null
    return {
      street: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf,
    }
  } catch {
    return null
  }
}
