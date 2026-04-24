import Link from 'next/link'
import { Plus, Search, Target, Building2, Calendar, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ROUND_STATUS_LABELS, ROUND_STATUS_COLORS } from '@/lib/utils'

const rounds = [
  {
    id: '1',
    name: 'Rodada de Agronegócio 2026',
    description: 'Rodada de negócios focada no setor agroindustrial',
    status: 'EM_ANDAMENTO',
    date: '22/04/2026',
    location: 'Centro de Convenções – Ribeirão Preto/SP',
    buyers: 18,
    suppliers: 30,
    meetings: 48,
    capacity: 60,
  },
  {
    id: '2',
    name: 'Rodada Têxtil Sul',
    description: 'Encontro de compradores e fornecedores do setor têxtil da região sul',
    status: 'PUBLICADA',
    date: '15/05/2026',
    location: 'Fiergs – Porto Alegre/RS',
    buyers: 12,
    suppliers: 20,
    meetings: 12,
    capacity: 80,
  },
  {
    id: '3',
    name: 'Rodada Tech Innovation',
    description: 'Rodada de inovação e tecnologia para startups e indústria',
    status: 'EM_PREPARACAO',
    date: '10/06/2026',
    location: 'Cubo Itaú – São Paulo/SP',
    buyers: 8,
    suppliers: 14,
    meetings: 0,
    capacity: 50,
  },
  {
    id: '4',
    name: 'Rodada Construção Civil Nordeste',
    description: 'Negócios entre construtoras e fornecedores do Nordeste',
    status: 'RASCUNHO',
    date: '20/07/2026',
    location: 'Salvador/BA',
    buyers: 0,
    suppliers: 0,
    meetings: 0,
    capacity: 40,
  },
  {
    id: '5',
    name: 'Rodada de Alimentos & Bebidas 2025',
    description: 'Rodada anual do setor de alimentos e bebidas',
    status: 'ENCERRADA',
    date: '10/11/2025',
    location: 'Expocenter Norte – São Paulo/SP',
    buyers: 22,
    suppliers: 38,
    meetings: 84,
    capacity: 90,
  },
]

export default function RodadasPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Rodadas</h1>
          <p className="text-neutral-500 text-sm mt-1">Gerencie as rodadas de negócios</p>
        </div>
        <Link href="/admin/rodadas/nova">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Rodada
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="bg-green-50 p-2.5 rounded-lg">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Em andamento</p>
              <p className="text-2xl font-bold text-neutral-900">1</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="bg-blue-50 p-2.5 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Agendadas</p>
              <p className="text-2xl font-bold text-neutral-900">3</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="bg-purple-50 p-2.5 rounded-lg">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Encerradas</p>
              <p className="text-2xl font-bold text-neutral-900">1</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="search"
                placeholder="Buscar rodadas..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-neutral-100">
            {rounds.map((round) => (
              <Link
                key={round.id}
                href={`/admin/rodadas/${round.id}/empresas`}
                className="block hover:bg-neutral-50 transition-colors"
              >
                <div className="px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-neutral-900 text-sm">{round.name}</h3>
                        <Badge className={ROUND_STATUS_COLORS[round.status]}>
                          {ROUND_STATUS_LABELS[round.status]}
                        </Badge>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">{round.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-neutral-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {round.date}
                        </span>
                        <span className="truncate">{round.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 shrink-0 text-right">
                      <div>
                        <p className="text-xs text-neutral-400">Compradores</p>
                        <p className="text-sm font-semibold text-neutral-700">{round.buyers}</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-400">Fornecedores</p>
                        <p className="text-sm font-semibold text-neutral-700">{round.suppliers}</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-400">Reuniões</p>
                        <p className="text-sm font-semibold text-neutral-700">{round.meetings}/{round.capacity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
