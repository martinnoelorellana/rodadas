import { BookOpen, CheckCircle, Eye, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BOOK_STATUS_LABELS } from '@/lib/utils'

const books = [
  { id: '1', company: 'Sementes Brasil SA', role: 'FORNECEDOR', status: 'PUBLICADO', items: 6, updatedAt: '20/04/2026', reviewer: 'Admin' },
  { id: '2', company: 'AgroTech Ltda', role: 'COMPRADOR', status: 'APROVADO', items: 8, updatedAt: '19/04/2026', reviewer: 'Admin' },
  { id: '3', company: 'Máquinas Agrícolas Ltda', role: 'FORNECEDOR', status: 'EM_REVISAO', items: 10, updatedAt: '21/04/2026', reviewer: null },
  { id: '4', company: 'TechFarm S/A', role: 'COMPRADOR', status: 'APROVADO', items: 5, updatedAt: '18/04/2026', reviewer: 'Admin' },
  { id: '5', company: 'FertilPro Agroquímica', role: 'FORNECEDOR', status: 'RASCUNHO', items: 4, updatedAt: '17/04/2026', reviewer: null },
  { id: '6', company: 'Cooperativa Norte Paulista', role: 'COMPRADOR', status: 'PUBLICADO', items: 12, updatedAt: '20/04/2026', reviewer: 'Admin' },
  { id: '7', company: 'BioDefense Agro', role: 'FORNECEDOR', status: 'EM_REVISAO', items: 7, updatedAt: '22/04/2026', reviewer: null },
  { id: '8', company: 'Grupo Cerrado Alimentos', role: 'COMPRADOR', status: 'RASCUNHO', items: 15, updatedAt: '16/04/2026', reviewer: null },
]

const STATUS_COLORS: Record<string, string> = {
  RASCUNHO: 'bg-gray-100 text-gray-600',
  EM_REVISAO: 'bg-yellow-50 text-yellow-700',
  APROVADO: 'bg-blue-50 text-blue-700',
  PUBLICADO: 'bg-green-50 text-green-700',
}

const ROLE_COLORS: Record<string, string> = {
  COMPRADOR: 'bg-blue-50 text-blue-700',
  FORNECEDOR: 'bg-purple-50 text-purple-700',
}

const stats = {
  total: books.length,
  published: books.filter(b => b.status === 'PUBLICADO').length,
  review: books.filter(b => b.status === 'EM_REVISAO').length,
  draft: books.filter(b => b.status === 'RASCUNHO' || b.status === 'APROVADO').length,
}

export default function BooksTab() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-900">{stats.total}</p>
          <p className="text-xs text-neutral-500 mt-1">Total</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{stats.published}</p>
          <p className="text-xs text-green-600 mt-1">Publicados</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-700">{stats.review}</p>
          <p className="text-xs text-yellow-600 mt-1">Em Revisão</p>
        </div>
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-700">{stats.draft}</p>
          <p className="text-xs text-neutral-500 mt-1">Outros</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {books.map((book) => (
          <Card key={book.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center shrink-0">
                    <BookOpen className="h-5 w-5 text-neutral-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-neutral-900 truncate">{book.company}</p>
                    <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                      <Badge className={ROLE_COLORS[book.role]} variant="outline">
                        {book.role === 'COMPRADOR' ? 'Comprador' : 'Fornecedor'}
                      </Badge>
                      <Badge className={STATUS_COLORS[book.status]}>
                        {BOOK_STATUS_LABELS[book.status]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-neutral-500">
                      <span>{book.items} itens</span>
                      <span className="flex items-center gap-0.5">
                        <Clock className="h-3 w-3" />
                        {book.updatedAt}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-100">
                <Button size="sm" variant="outline" className="text-xs h-7">
                  <Eye className="h-3.5 w-3.5 mr-1.5" />
                  Ver Book
                </Button>
                {book.status === 'EM_REVISAO' && (
                  <Button size="sm" className="text-xs h-7">
                    <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                    Aprovar
                  </Button>
                )}
                {book.status === 'APROVADO' && (
                  <Button size="sm" variant="outline" className="text-xs h-7 text-green-700 border-green-300">
                    Publicar
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
