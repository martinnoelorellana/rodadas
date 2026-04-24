'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { use } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ROUND_STATUS_LABELS, ROUND_STATUS_COLORS } from '@/lib/utils'

const mockRound = {
  id: '1',
  name: 'Rodada de Agronegócio 2026',
  status: 'EM_ANDAMENTO',
  date: '22/04/2026',
  location: 'Centro de Convenções – Ribeirão Preto/SP',
}

const TABS = [
  { slug: 'empresas', label: 'Empresas' },
  { slug: 'datas', label: 'Datas' },
  { slug: 'participantes', label: 'Participantes' },
  { slug: 'agendamentos', label: 'Agendamentos' },
  { slug: 'credenciamento', label: 'Credenciamento' },
  { slug: 'avaliacoes', label: 'Avaliações' },
  { slug: 'books', label: 'Books' },
  { slug: 'agendas', label: 'Agendas' },
]

export default function RoundLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const pathname = usePathname()
  const round = mockRound

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <Link href="/admin/rodadas">
          <button className="mt-1 p-1.5 rounded-lg hover:bg-neutral-100 transition-colors">
            <ArrowLeft className="h-4 w-4 text-neutral-500" />
          </button>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold text-neutral-900 truncate">{round.name}</h1>
            <Badge className={ROUND_STATUS_COLORS[round.status]}>
              {ROUND_STATUS_LABELS[round.status]}
            </Badge>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            {round.date} · {round.location}
          </p>
        </div>
      </div>

      <div className="border-b border-neutral-200 -mx-6 px-6">
        <nav className="flex gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const href = `/admin/rodadas/${id}/${tab.slug}`
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={tab.slug}
                href={href}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#1b47a0] text-[#1b47a0]'
                    : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300'
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div>{children}</div>
    </div>
  )
}
