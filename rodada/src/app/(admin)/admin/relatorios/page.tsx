import { Download, BarChart3, TrendingUp, FileText, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const reports = [
  { id: '1', name: 'Relatório Geral de Agendamentos', description: 'Consolidado de todas as reuniões da rodada', icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: '2', name: 'Relatório de Avaliações', description: 'Médias e scores por empresa e critério', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
  { id: '3', name: 'Relatório de Participantes', description: 'Lista completa com credenciamento e presença', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: '4', name: 'Relatório de Negócios', description: 'Interesse de negócios por empresa e item', icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50' },
]

const roundStats = [
  { round: 'Rodada de Agronegócio 2026', meetings: 48, capacity: 60, avgScore: 4.1, participants: 124 },
  { round: 'Rodada Têxtil Sul', meetings: 12, capacity: 80, avgScore: null, participants: 42 },
  { round: 'Rodada de Alimentos & Bebidas 2025', meetings: 84, capacity: 90, avgScore: 4.4, participants: 210 },
]

export default function RelatoriosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Relatórios</h1>
        <p className="text-neutral-500 text-sm mt-1">Exporte e analise dados das rodadas</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {reports.map((r) => {
          const Icon = r.icon
          return (
            <Card key={r.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className={`${r.bg} p-2.5 rounded-lg shrink-0`}>
                      <Icon className={`h-5 w-5 ${r.color}`} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-neutral-900">{r.name}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">{r.description}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs">
                    <Download className="h-3.5 w-3.5 mr-1.5" />
                    Excel
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-xs">
                    <Download className="h-3.5 w-3.5 mr-1.5" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader><CardTitle>Resumo por Rodada</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            {roundStats.map((r) => (
              <div key={r.round} className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-sm text-neutral-900 truncate">{r.round}</p>
                  <div className="flex items-center gap-6 shrink-0 text-right text-sm">
                    <div>
                      <p className="text-xs text-neutral-400">Participantes</p>
                      <p className="font-semibold">{r.participants}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">Reuniões</p>
                      <p className="font-semibold">{r.meetings}/{r.capacity}</p>
                    </div>
                    {r.avgScore && (
                      <div>
                        <p className="text-xs text-neutral-400">Avaliação</p>
                        <p className="font-semibold text-yellow-600">{r.avgScore}/5</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-neutral-500">
                    <span>Ocupação</span>
                    <span>{Math.round((r.meetings / r.capacity) * 100)}%</span>
                  </div>
                  <Progress value={(r.meetings / r.capacity) * 100} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
