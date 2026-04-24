import {
  Target, Building2, Users, Calendar,
  TrendingUp, Clock, CheckCircle, AlertCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ROUND_STATUS_LABELS, ROUND_STATUS_COLORS } from '@/lib/utils'

const stats = [
  { label: 'Rodadas Ativas', value: '3', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Empresas Cadastradas', value: '48', icon: Building2, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Participantes', value: '124', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Agendamentos', value: '312', icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50' },
]

const recentRounds = [
  { id: '1', name: 'Rodada de Agronegócio 2026', status: 'EM_ANDAMENTO', date: '22/04/2026', meetings: 48, capacity: 60 },
  { id: '2', name: 'Rodada Têxtil Sul', status: 'PUBLICADA', date: '15/05/2026', meetings: 12, capacity: 80 },
  { id: '3', name: 'Rodada Tech Innovation', status: 'EM_PREPARACAO', date: '10/06/2026', meetings: 0, capacity: 50 },
]

const upcomingMeetings = [
  { time: '09:00', company: 'AgroTech Ltda', partner: 'Sementes Brasil', table: 'Mesa 1' },
  { time: '09:30', company: 'TechFarm S/A', partner: 'Irrigação Total', table: 'Mesa 2' },
  { time: '10:00', company: 'Cooperativa Norte', partner: 'Máquinas Agrícolas', table: 'Mesa 1' },
  { time: '10:30', company: 'FertilPro', partner: 'Distribuidora Sul', table: 'Mesa 3' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500 text-sm mt-1">Visão geral das rodadas e atividades</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-neutral-500">{stat.label}</p>
                    <p className="text-3xl font-bold text-neutral-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.bg} p-2.5 rounded-lg`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Rodadas Recentes</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRounds.map((round) => (
                <div key={round.id} className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium text-neutral-900 text-sm truncate">{round.name}</p>
                      <p className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                        <Clock className="h-3 w-3" />{round.date}
                      </p>
                    </div>
                    <Badge className={ROUND_STATUS_COLORS[round.status]}>{ROUND_STATUS_LABELS[round.status]}</Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-neutral-500">
                      <span>Agendamentos</span><span>{round.meetings}/{round.capacity}</span>
                    </div>
                    <Progress value={(round.meetings / round.capacity) * 100} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Próximas Reuniões – Hoje</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingMeetings.map((m, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                  <div className="text-center min-w-[44px]">
                    <p className="text-sm font-bold text-[#1b47a0]">{m.time}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 truncate">{m.company}</p>
                    <p className="text-xs text-neutral-500 truncate">↔ {m.partner}</p>
                  </div>
                  <Badge variant="info" className="shrink-0 text-xs">{m.table}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader><CardTitle>Atenção</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
              <AlertCircle className="h-4 w-4 text-yellow-600 shrink-0" />
              <p className="text-sm text-yellow-800"><strong>8 participantes</strong> da "Rodada de Agronegócio" ainda não foram credenciados.</p>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <TrendingUp className="h-4 w-4 text-blue-600 shrink-0" />
              <p className="text-sm text-blue-800"><strong>15 avaliações</strong> pendentes de coleta na rodada anterior.</p>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 border border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
              <p className="text-sm text-green-800">Rodada Têxtil Sul publicada. <strong>12 agendamentos</strong> confirmados.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
