import { BookOpen, Package, Eye, Clock, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const myBook = {
  company: 'Sementes Brasil SA',
  status: 'PUBLICADO',
  updatedAt: '20/04/2026',
  items: [
    { id: '1', name: 'Semente de Soja RR1', type: 'MATERIAL', description: 'Semente certificada de alto rendimento, resistente a herbicida glifosato.' },
    { id: '2', name: 'Semente de Milho Híbrido DKB 230', type: 'MATERIAL', description: 'Híbrido de alta produtividade para cerrado e solo argiloso.' },
    { id: '3', name: 'Semente de Trigo BRS 264', type: 'MATERIAL', description: 'Variedade de alta qualidade industrial para panificação.' },
    { id: '4', name: 'Muda de Cana-de-açúcar RB867515', type: 'MATERIAL', description: 'Variedade de alta produção e excelente qualidade de caldo.' },
    { id: '5', name: 'Consultoria em Melhoramento Genético', type: 'SERVICO', description: 'Serviço de consultoria técnica para seleção e manejo de cultivares.' },
    { id: '6', name: 'Análise de Solo e Sementes', type: 'SERVICO', description: 'Análise laboratorial para certificação de qualidade e pureza.' },
  ],
}

const partnerBooks = [
  { id: '1', company: 'AgroTech Ltda', role: 'COMPRADOR', itemCount: 8, status: 'PUBLICADO' },
  { id: '2', company: 'TechFarm S/A', role: 'COMPRADOR', itemCount: 5, status: 'PUBLICADO' },
  { id: '3', company: 'Cooperativa Norte Paulista', role: 'COMPRADOR', itemCount: 12, status: 'PUBLICADO' },
  { id: '4', company: 'Grupo Cerrado Alimentos', role: 'COMPRADOR', itemCount: 15, status: 'PUBLICADO' },
]

const STATUS_LABELS: Record<string, string> = {
  RASCUNHO: 'Rascunho',
  EM_REVISAO: 'Em Revisão',
  APROVADO: 'Aprovado',
  PUBLICADO: 'Publicado',
}

const STATUS_COLORS: Record<string, string> = {
  RASCUNHO: 'bg-gray-100 text-gray-600',
  EM_REVISAO: 'bg-yellow-50 text-yellow-700',
  APROVADO: 'bg-blue-50 text-blue-700',
  PUBLICADO: 'bg-green-50 text-green-700',
}

export default function BooksPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Books</h1>
        <p className="text-sm text-neutral-500 mt-0.5">Meu catálogo e books dos compradores</p>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-neutral-700 mb-3">Meu Book</h2>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="font-bold text-neutral-900">{myBook.company}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={STATUS_COLORS[myBook.status]}>
                    {STATUS_LABELS[myBook.status]}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-neutral-400">
                    <Clock className="h-3 w-3" />
                    Atualizado em {myBook.updatedAt}
                  </span>
                </div>
              </div>
              {myBook.status === 'PUBLICADO' && (
                <div className="flex items-center gap-1.5 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-xs font-medium">Publicado</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {myBook.items.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                  <div className={`p-1.5 rounded-md ${item.type === 'MATERIAL' ? 'bg-blue-50' : 'bg-purple-50'}`}>
                    <Package className={`h-3.5 w-3.5 ${item.type === 'MATERIAL' ? 'text-blue-500' : 'text-purple-500'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900">{item.name}</p>
                    <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{item.description}</p>
                  </div>
                  <Badge className={item.type === 'MATERIAL' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'} variant="outline">
                    {item.type === 'MATERIAL' ? 'Material' : 'Serviço'}
                  </Badge>
                </div>
              ))}
            </div>

            <Button variant="outline" size="sm" className="w-full mt-4">
              Editar Book
            </Button>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-neutral-700 mb-3">Books dos Compradores</h2>
        <div className="space-y-2">
          {partnerBooks.map((book) => (
            <Card key={book.id}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="h-4 w-4 text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 truncate">{book.company}</p>
                  <p className="text-xs text-neutral-500">{book.itemCount} itens de interesse</p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-xs shrink-0">
                  <Eye className="h-3.5 w-3.5 mr-1.5" />
                  Ver
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
