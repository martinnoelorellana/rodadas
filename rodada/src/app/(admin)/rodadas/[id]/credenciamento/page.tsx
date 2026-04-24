'use client'

import { useState } from 'react'
import { QrCode, Search, UserCheck, UserX, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const participants = [
  { id: '1', name: 'Marcos Almeida', company: 'Sementes Brasil SA', role: 'FORNECEDOR', credentialed: true, checkinTime: '08:12' },
  { id: '2', name: 'Ana Costa', company: 'AgroTech Ltda', role: 'COMPRADOR', credentialed: true, checkinTime: '08:19' },
  { id: '3', name: 'Roberto Lima', company: 'Cooperativa Norte Paulista', role: 'COMPRADOR', credentialed: false, checkinTime: null },
  { id: '4', name: 'Julia Santos', company: 'Máquinas Agrícolas Ltda', role: 'FORNECEDOR', credentialed: true, checkinTime: '08:24' },
  { id: '5', name: 'Pedro Ferreira', company: 'TechFarm S/A', role: 'COMPRADOR', credentialed: false, checkinTime: null },
  { id: '6', name: 'Carla Mendes', company: 'FertilPro Agroquímica', role: 'FORNECEDOR', credentialed: true, checkinTime: '08:31' },
  { id: '7', name: 'Lucas Oliveira', company: 'BioDefense Agro', role: 'FORNECEDOR', credentialed: false, checkinTime: null },
  { id: '8', name: 'Fernanda Rocha', company: 'Grupo Cerrado Alimentos', role: 'COMPRADOR', credentialed: true, checkinTime: '08:47' },
]

const ROLE_COLORS: Record<string, string> = {
  COMPRADOR: 'bg-blue-50 text-blue-700',
  FORNECEDOR: 'bg-purple-50 text-purple-700',
}

const ROLE_LABELS: Record<string, string> = {
  COMPRADOR: 'Comprador',
  FORNECEDOR: 'Fornecedor',
}

export default function CredenciamentoTab() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'done' | 'pending'>('all')

  const credentialed = participants.filter(p => p.credentialed).length
  const pending = participants.length - credentialed

  const filtered = participants.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.company.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || (filter === 'done' ? p.credentialed : !p.credentialed)
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-900">{participants.length}</p>
          <p className="text-xs text-neutral-500 mt-1">Total</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{credentialed}</p>
          <p className="text-xs text-green-600 mt-1">Credenciados</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-red-600">{pending}</p>
          <p className="text-xs text-red-500 mt-1">Pendentes</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Buscar participante ou empresa..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
          />
        </div>
        <div className="flex gap-1 bg-neutral-100 p-1 rounded-lg">
          {(['all', 'done', 'pending'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === f ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
              {f === 'all' ? 'Todos' : f === 'done' ? 'Credenciados' : 'Pendentes'}
            </button>
          ))}
        </div>
        <Button size="sm">
          <QrCode className="h-4 w-4 mr-2" />
          Escanear QR
        </Button>
      </div>

      <div className="grid gap-2">
        {filtered.map((p) => (
          <Card key={p.id} className={p.credentialed ? '' : 'border-red-100'}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className={`text-xs font-bold ${p.credentialed ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-500'}`}>
                    {p.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-neutral-900">{p.name}</p>
                    <Badge className={ROLE_COLORS[p.role]}>{ROLE_LABELS[p.role]}</Badge>
                  </div>
                  <p className="text-xs text-neutral-500 truncate">{p.company}</p>
                </div>
                <div className="text-right shrink-0">
                  {p.credentialed ? (
                    <div className="flex items-center gap-1.5 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <div>
                        <p className="text-xs font-semibold">Credenciado</p>
                        <p className="text-xs text-green-500">{p.checkinTime}</p>
                      </div>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" className="text-xs h-8">
                      Credenciar
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
