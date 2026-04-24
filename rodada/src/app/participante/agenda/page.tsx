import { Clock, MapPin, CheckCircle, Circle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const sessions = [
  {
    id: '1',
    label: '1ª Sessão',
    start: '08:30',
    end: '12:00',
    meetings: [
      { id: 'm1', time: '08:30', company: 'AgroTech Ltda', contact: 'Ana Costa', table: 'Mesa 1', status: 'REALIZADO', note: 'Interesse em 5 itens de sementes' },
      { id: 'm2', time: '09:05', company: 'TechFarm S/A', contact: 'Pedro Ferreira', table: 'Mesa 3', status: 'REALIZADO', note: '' },
      { id: 'm3', time: '09:40', company: 'Cooperativa Norte Paulista', contact: 'Roberto Lima', table: 'Mesa 2', status: 'CONFIRMADO', note: '' },
      { id: 'm4', time: '10:15', company: 'Grupo Cerrado Alimentos', contact: 'Fernanda Rocha', table: 'Mesa 1', status: 'CONFIRMADO', note: '' },
      { id: 'm5', time: '10:50', company: '—', contact: '—', table: 'Mesa Livre', status: 'LIVRE', note: '' },
    ],
  },
  {
    id: '2',
    label: '2ª Sessão',
    start: '13:30',
    end: '17:30',
    meetings: [
      { id: 'm6', time: '13:30', company: 'AgroTech Ltda', contact: 'Ana Costa', table: 'Mesa 2', status: 'PENDENTE', note: '' },
      { id: 'm7', time: '14:05', company: 'FertilPro Agroquímica', contact: 'Carla Mendes', table: 'Mesa 1', status: 'PENDENTE', note: '' },
      { id: 'm8', time: '14:40', company: 'Cooperativa Norte', contact: 'Roberto Lima', table: 'Mesa 3', status: 'PENDENTE', note: '' },
      { id: 'm9', time: '15:15', company: '—', contact: '—', table: 'Mesa Livre', status: 'LIVRE', note: '' },
    ],
  },
]

const STATUS_CONFIG: Record<string, { color: string; label: string; icon: 'check' | 'circle' }> = {
  REALIZADO: { color: 'bg-green-50 text-green-700', label: 'Realizado', icon: 'check' },
  CONFIRMADO: { color: 'bg-blue-50 text-blue-700', label: 'Confirmado', icon: 'circle' },
  PENDENTE: { color: 'bg-neutral-100 text-neutral-600', label: 'Pendente', icon: 'circle' },
  LIVRE: { color: 'bg-neutral-50 text-neutral-400', label: 'Livre', icon: 'circle' },
}

export default function AgendaPage() {
  const totalMeetings = sessions.flatMap(s => s.meetings).filter(m => m.status !== 'LIVRE').length
  const done = sessions.flatMap(s => s.meetings).filter(m => m.status === 'REALIZADO').length

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Minha Agenda</h1>
        <p className="text-sm text-neutral-500 mt-0.5">Quarta-feira, 22 de abril de 2026</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-neutral-900">{totalMeetings}</p>
          <p className="text-xs text-neutral-500">Reuniões</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-green-700">{done}</p>
          <p className="text-xs text-green-600">Realizadas</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-blue-700">{totalMeetings - done}</p>
          <p className="text-xs text-blue-600">Restantes</p>
        </div>
      </div>

      {sessions.map((session) => (
        <div key={session.id} className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-neutral-200" />
            <span className="text-xs font-semibold text-neutral-500 px-2">
              {session.label} · {session.start} – {session.end}
            </span>
            <div className="h-px flex-1 bg-neutral-200" />
          </div>

          <div className="space-y-2">
            {session.meetings.map((m) => {
              const config = STATUS_CONFIG[m.status]
              const isFree = m.status === 'LIVRE'
              return (
                <Card key={m.id} className={isFree ? 'opacity-50' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="min-w-[44px] text-center">
                        <p className="text-sm font-bold text-[#1b47a0]">{m.time}</p>
                      </div>
                      <div className="flex-1 min-w-0">
                        {isFree ? (
                          <p className="text-sm text-neutral-400 italic">Horário livre</p>
                        ) : (
                          <>
                            <p className="font-semibold text-sm text-neutral-900 truncate">{m.company}</p>
                            <p className="text-xs text-neutral-500 mt-0.5">{m.contact}</p>
                            <div className="flex items-center gap-1 mt-1 text-xs text-neutral-400">
                              <MapPin className="h-3 w-3" />
                              {m.table}
                            </div>
                            {m.note && (
                              <p className="mt-1.5 text-xs text-neutral-600 bg-neutral-50 rounded-lg px-2 py-1.5">
                                {m.note}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                      {!isFree && (
                        <Badge className={config.color}>{config.label}</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
