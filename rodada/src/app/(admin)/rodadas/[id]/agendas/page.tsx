import { Download, Clock, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const schedule = [
  {
    time: '08:00',
    type: 'EVENT',
    label: 'Cerimônia de Abertura',
    location: 'Auditório Principal',
    color: 'bg-blue-100 border-blue-300 text-blue-900',
    badge: 'bg-blue-100 text-blue-800',
    badgeLabel: 'Abertura',
  },
  {
    time: '08:30',
    type: 'SESSION',
    label: '1ª Sessão de Reuniões',
    sublabel: '08:30 → 12:00 · 7 slots · 10 mesas simultâneas',
    location: 'Salão de Negócios',
    color: 'bg-green-50 border-green-200 text-green-900',
    badge: 'bg-green-100 text-green-800',
    badgeLabel: 'Reuniões',
    slots: [
      { time: '08:30', meetings: 10 },
      { time: '09:05', meetings: 10 },
      { time: '09:40', meetings: 9 },
      { time: '10:15', meetings: 10 },
      { time: '10:50', meetings: 8 },
      { time: '11:25', meetings: 7 },
    ],
  },
  {
    time: '12:00',
    type: 'EVENT',
    label: 'Almoço & Networking',
    location: 'Restaurante',
    color: 'bg-orange-50 border-orange-200 text-orange-900',
    badge: 'bg-orange-100 text-orange-800',
    badgeLabel: 'Networking',
  },
  {
    time: '13:00',
    type: 'EVENT',
    label: 'Palestra: Tendências do Agronegócio 2026',
    location: 'Auditório Principal',
    color: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    badge: 'bg-yellow-100 text-yellow-800',
    badgeLabel: 'Palestra',
  },
  {
    time: '13:30',
    type: 'SESSION',
    label: '2ª Sessão de Reuniões',
    sublabel: '13:30 → 17:30 · 8 slots · 10 mesas simultâneas',
    location: 'Salão de Negócios',
    color: 'bg-green-50 border-green-200 text-green-900',
    badge: 'bg-green-100 text-green-800',
    badgeLabel: 'Reuniões',
    slots: [
      { time: '13:30', meetings: 10 },
      { time: '14:05', meetings: 9 },
      { time: '14:40', meetings: 10 },
      { time: '15:15', meetings: 8 },
      { time: '15:50', meetings: 10 },
      { time: '16:25', meetings: 9 },
      { time: '17:00', meetings: 7 },
    ],
  },
  {
    time: '17:30',
    type: 'EVENT',
    label: 'Encerramento e Premiação',
    location: 'Auditório Principal',
    color: 'bg-purple-50 border-purple-200 text-purple-900',
    badge: 'bg-purple-100 text-purple-800',
    badgeLabel: 'Encerramento',
  },
]

export default function AgendasTab() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-neutral-900">Agenda do Evento</h2>
          <p className="text-sm text-neutral-500">Quarta-feira, 22 de abril de 2026</p>
        </div>
        <Button size="sm" variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Exportar PDF
        </Button>
      </div>

      <div className="relative">
        <div className="absolute left-[72px] top-0 bottom-0 w-px bg-neutral-200" />

        <div className="space-y-4">
          {schedule.map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="min-w-[72px] pt-3 text-right">
                <span className="text-sm font-mono font-bold text-neutral-600">{item.time}</span>
              </div>
              <div className="flex-1 pl-6 relative">
                <div className="absolute left-0 top-4 w-3 h-3 rounded-full bg-white border-2 border-neutral-300 -translate-x-1.5" />
                <div className={`rounded-xl border p-4 ${item.color}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-sm">{item.label}</p>
                        <Badge className={item.badge}>{item.badgeLabel}</Badge>
                      </div>
                      {item.sublabel && (
                        <p className="text-xs mt-0.5 opacity-70">{item.sublabel}</p>
                      )}
                      <div className="flex items-center gap-1 mt-1 text-xs opacity-60">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </div>
                    </div>
                  </div>

                  {item.slots && (
                    <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {item.slots.map((slot) => (
                        <div key={slot.time} className="bg-white/60 rounded-lg p-2 text-center">
                          <p className="text-xs font-mono font-bold">{slot.time}</p>
                          <p className="text-xs opacity-60">{slot.meetings} reuniões</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
