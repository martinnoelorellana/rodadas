'use client'

import { useState } from 'react'
import { Star, Send, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const criteria = [
  { id: 'quality', label: 'Qualidade do Produto/Serviço' },
  { id: 'delivery', label: 'Prazo de Entrega' },
  { id: 'commercial', label: 'Condições Comerciais' },
  { id: 'service', label: 'Atendimento' },
]

const meetings = [
  { id: '1', time: '08:30', company: 'AgroTech Ltda', contact: 'Ana Costa', status: 'DONE', scores: { quality: 5, delivery: 4, commercial: 4, service: 5 } },
  { id: '2', time: '09:05', company: 'TechFarm S/A', contact: 'Pedro Ferreira', status: 'DONE', scores: { quality: 4, delivery: 3, commercial: 4, service: 4 } },
  { id: '3', time: '09:40', company: 'Cooperativa Norte Paulista', contact: 'Roberto Lima', status: 'PENDING', scores: {} },
  { id: '4', time: '10:15', company: 'Grupo Cerrado Alimentos', contact: 'Fernanda Rocha', status: 'PENDING', scores: {} },
  { id: '5', time: '13:30', company: 'AgroTech Ltda', contact: 'Ana Costa', status: 'PENDING', scores: {} },
]

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`h-6 w-6 transition-colors ${
              star <= (hovered || value)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-neutral-200'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

export default function AvaliacoesPage() {
  const [scores, setScores] = useState<Record<string, Record<string, number>>>({})
  const [submitted, setSubmitted] = useState<Set<string>>(new Set())

  const pending = meetings.filter(m => m.status === 'PENDING')
  const done = meetings.filter(m => m.status === 'DONE')

  function handleScore(meetingId: string, criteriaId: string, value: number) {
    setScores(prev => ({
      ...prev,
      [meetingId]: { ...(prev[meetingId] ?? {}), [criteriaId]: value },
    }))
  }

  function handleSubmit(meetingId: string) {
    setSubmitted(prev => new Set([...prev, meetingId]))
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Avaliações</h1>
        <p className="text-sm text-neutral-500 mt-0.5">{pending.length} reuniões aguardando avaliação</p>
      </div>

      {pending.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-neutral-700">Pendentes</h2>
          {pending.map((m) => {
            const isSubmitted = submitted.has(m.id)
            const meetingScores = scores[m.id] ?? {}
            const allFilled = criteria.every(c => meetingScores[c.id])

            if (isSubmitted) {
              return (
                <Card key={m.id} className="border-green-200 bg-green-50">
                  <CardContent className="p-4 flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-green-800">{m.company}</p>
                      <p className="text-xs text-green-600">Avaliação enviada com sucesso!</p>
                    </div>
                  </CardContent>
                </Card>
              )
            }

            return (
              <Card key={m.id}>
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-neutral-900">{m.company}</p>
                      <p className="text-xs text-neutral-500">{m.contact} · {m.time}</p>
                    </div>
                    <Badge className="bg-yellow-50 text-yellow-700">Pendente</Badge>
                  </div>
                  <div className="space-y-3 pt-2 border-t border-neutral-100">
                    {criteria.map((c) => (
                      <div key={c.id} className="flex items-center justify-between gap-3">
                        <p className="text-xs text-neutral-700 flex-1">{c.label}</p>
                        <StarRating
                          value={meetingScores[c.id] ?? 0}
                          onChange={(v) => handleScore(m.id, c.id, v)}
                        />
                      </div>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    className="w-full"
                    disabled={!allFilled}
                    onClick={() => handleSubmit(m.id)}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Enviar Avaliação
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {done.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-neutral-700">Concluídas</h2>
          {done.map((m) => {
            const avg = Object.values(m.scores).reduce((a, b) => a + b, 0) / Object.values(m.scores).length
            return (
              <Card key={m.id} className="opacity-75">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-neutral-900">{m.company}</p>
                      <p className="text-xs text-neutral-500">{m.contact} · {m.time}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className={`h-3.5 w-3.5 ${star <= Math.round(avg) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-200'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-neutral-700">{avg.toFixed(1)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
