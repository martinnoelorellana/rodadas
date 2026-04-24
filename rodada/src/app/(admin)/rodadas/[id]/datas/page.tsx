import { Plus, Clock, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const sessions = [
  { id: '1', date: '22/04/2026', weekday: 'Quarta-feira', start: '08:30', end: '12:00', duration: 30, interval: 5, slots: 7, tables: 10 },
  { id: '2', date: '22/04/2026', weekday: 'Quarta-feira', start: '13:30', end: '17:30', duration: 30, interval: 5, slots: 8, tables: 10 },
]

const events = [
  { id: '1', date: '22/04/2026', time: '08:00', type: 'ABERTURA', name: 'Cerimônia de Abertura', location: 'Auditório Principal' },
  { id: '2', date: '22/04/2026', time: '12:00', type: 'NETWORKING', name: 'Coffee Break & Networking', location: 'Foyer' },
  { id: '3', date: '22/04/2026', time: '13:00', type: 'PALESTRA', name: 'Tendências do Agronegócio 2026', location: 'Auditório Principal' },
  { id: '4', date: '22/04/2026', time: '17:30', type: 'ENCERRAMENTO', name: 'Encerramento e Premiação', location: 'Auditório Principal' },
]

const EVENT_COLORS: Record<string, string> = {
  ABERTURA: 'bg-blue-100 text-blue-800',
  ENCERRAMENTO: 'bg-purple-100 text-purple-800',
  SESSAO_REUNIOES: 'bg-green-100 text-green-800',
  NETWORKING: 'bg-orange-100 text-orange-800',
  PALESTRA: 'bg-yellow-100 text-yellow-800',
}

const EVENT_LABELS: Record<string, string> = {
  ABERTURA: 'Abertura',
  ENCERRAMENTO: 'Encerramento',
  SESSAO_REUNIOES: 'Sessão de Reuniões',
  NETWORKING: 'Networking',
  PALESTRA: 'Palestra',
}

export default function DatasTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-neutral-900">Sessões de Reuniões</h2>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Sessão
        </Button>
      </div>

      <div className="grid gap-4">
        {sessions.map((s, i) => (
          <Card key={s.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#1b47a0] rounded-xl flex flex-col items-center justify-center text-white shrink-0">
                    <span className="text-xs font-medium leading-none">Sessão</span>
                    <span className="text-lg font-black leading-none">{i + 1}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">{s.weekday}, {s.date}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-sm text-neutral-600">
                      <Clock className="h-3.5 w-3.5" />
                      {s.start} – {s.end}
                    </div>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      <span className="text-xs text-neutral-500">Duração: <strong>{s.duration} min</strong></span>
                      <span className="text-xs text-neutral-500">Intervalo: <strong>{s.interval} min</strong></span>
                      <span className="text-xs text-neutral-500">Mesas: <strong>{s.tables}</strong></span>
                      <span className="text-xs text-neutral-500">Slots: <strong>{s.slots}</strong></span>
                    </div>
                  </div>
                </div>
                <button className="text-xs text-[#1b47a0] hover:underline">Editar</button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-neutral-900">Programação do Evento</h2>
        <Button size="sm" variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Evento
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-neutral-100">
            {events.map((ev) => (
              <div key={ev.id} className="flex items-center gap-4 px-5 py-3">
                <div className="text-center min-w-[52px]">
                  <p className="text-sm font-bold text-[#1b47a0]">{ev.time}</p>
                  <p className="text-xs text-neutral-400">{ev.date.slice(0, 5)}</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">{ev.name}</p>
                  <p className="text-xs text-neutral-500">{ev.location}</p>
                </div>
                <Badge className={EVENT_COLORS[ev.type]}>{EVENT_LABELS[ev.type]}</Badge>
                <ChevronRight className="h-4 w-4 text-neutral-300" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
