import Link from 'next/link'
import { Calendar, Star, Clock, CheckCircle, ChevronRight, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const round = {
  name: 'Rodada de Agronegócio 2026',
  date: 'Quarta-feira, 22 de abril de 2026',
  location: 'Centro de Convenções – Ribeirão Preto/SP',
  status: 'EM_ANDAMENTO',
}

const todayMeetings = [
  { id: '1', time: '09:05', buyer: 'AgroTech Ltda', table: 'Mesa 2', status: 'REALIZADO' },
  { id: '2', time: '09:40', buyer: 'TechFarm S/A', table: 'Mesa 1', status: 'CONFIRMADO' },
  { id: '3', time: '10:15', buyer: 'Cooperativa Norte Paulista', table: 'Mesa 3', status: 'CONFIRMADO' },
  { id: '4', time: '14:05', buyer: 'Grupo Cerrado Alimentos', table: 'Mesa 2', status: 'PENDENTE' },
  { id: '5', time: '14:40', buyer: 'AgroTech Ltda', table: 'Mesa 1', status: 'PENDENTE' },
]

const MEETING_STATUS_COLORS: Record<string, string> = {
  CONFIRMADO: 'bg-blue-50 text-blue-700',
  REALIZADO: 'bg-green-50 text-green-700',
  PENDENTE: 'bg-neutral-100 text-neutral-600',
  CANCELADO: 'bg-red-50 text-red-600',
}

const MEETING_STATUS_LABELS: Record<string, string> = {
  CONFIRMADO: 'Confirmado',
  REALIZADO: 'Realizado',
  PENDENTE: 'Pendente',
  CANCELADO: 'Cancelado',
}

export default function ParticipanteDashboard() {
  const done = todayMeetings.filter(m => m.status === 'REALIZADO').length
  const pending = todayMeetings.filter(m => m.status !== 'REALIZADO' && m.status !== 'CANCELADO').length

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-neutral-500">Bom dia, Marcos!</p>
        <h1 className="text-xl font-bold text-neutral-900 mt-0.5">Meu Dashboard</h1>
      </div>

      <Card className="bg-gradient-to-br from-[#1b47a0] to-[#2d5cb8] text-white border-0">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-white/70" />
                <p className="text-xs text-white/70 font-medium">Rodada Ativa</p>
              </div>
              <p className="font-bold text-base leading-snug">{round.name}</p>
              <p className="text-xs text-white/70 mt-1">{round.date}</p>
              <p className="text-xs text-white/60 truncate">{round.location}</p>
            </div>
            <Badge className="bg-green-400 text-green-900 shrink-0">Em Andamento</Badge>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/20">
            <div className="text-center">
              <p className="text-2xl font-black">{todayMeetings.length}</p>
              <p className="text-xs text-white/60">Reuniões</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-green-300">{done}</p>
              <p className="text-xs text-white/60">Realizadas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-blue-200">{pending}</p>
              <p className="text-xs text-white/60">Pendentes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">Reuniões de Hoje</CardTitle>
            <Link href="/participante/agenda" className="text-xs text-[#1b47a0] hover:underline">
              Ver todas
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-neutral-100">
            {todayMeetings.map((m) => (
              <div key={m.id} className="flex items-center gap-3 px-5 py-3">
                <div className="text-center min-w-[44px]">
                  <p className="text-sm font-bold text-[#1b47a0]">{m.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 truncate">{m.buyer}</p>
                  <p className="text-xs text-neutral-400">{m.table}</p>
                </div>
                <Badge className={MEETING_STATUS_COLORS[m.status]}>
                  {MEETING_STATUS_LABELS[m.status]}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/participante/avaliacoes">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="bg-yellow-50 p-2.5 rounded-lg">
                <Star className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <p className="font-semibold text-sm">Avaliações</p>
                <p className="text-xs text-red-500 font-medium">3 pendentes</p>
              </div>
              <ChevronRight className="h-4 w-4 text-neutral-300 ml-auto" />
            </CardContent>
          </Card>
        </Link>
        <Link href="/participante/books">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-lg">
                <Target className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="font-semibold text-sm">Meu Book</p>
                <p className="text-xs text-green-600 font-medium">Publicado</p>
              </div>
              <ChevronRight className="h-4 w-4 text-neutral-300 ml-auto" />
            </CardContent>
          </Card>
        </Link>
      </div>

      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-4 flex items-center gap-3">
          <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-green-800">Credenciamento realizado</p>
            <p className="text-xs text-green-600">Entrada registrada às 08:12 · Mesa A</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
