import { Star, TrendingUp, Download } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const criteria = [
  { name: 'Qualidade do Produto/Serviço', avg: 4.2, total: 38 },
  { name: 'Prazo de Entrega', avg: 3.8, total: 38 },
  { name: 'Condições Comerciais', avg: 4.0, total: 38 },
  { name: 'Atendimento', avg: 4.5, total: 38 },
]

const evaluations = [
  { id: '1', buyer: 'AgroTech Ltda', supplier: 'Sementes Brasil SA', time: '08:30', avgScore: 4.5, status: 'COMPLETA' },
  { id: '2', buyer: 'TechFarm S/A', supplier: 'Irrigação Total ME', time: '08:30', avgScore: 3.8, status: 'COMPLETA' },
  { id: '3', buyer: 'Cooperativa Norte', supplier: 'Máquinas Agrícolas Ltda', time: '08:30', avgScore: 4.2, status: 'COMPLETA' },
  { id: '4', buyer: 'AgroTech Ltda', supplier: 'FertilPro Agroquímica', time: '09:05', avgScore: 4.0, status: 'COMPLETA' },
  { id: '5', buyer: 'Grupo Cerrado Alimentos', supplier: 'BioDefense Agro', time: '09:05', avgScore: null, status: 'PENDENTE' },
  { id: '6', buyer: 'TechFarm S/A', supplier: 'Sementes Brasil SA', time: '09:40', avgScore: null, status: 'PENDENTE' },
]

function Stars({ value }: { value: number | null }) {
  if (!value) return <span className="text-xs text-neutral-400">—</span>
  return (
    <div className="flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
      <span className="text-sm font-semibold">{value.toFixed(1)}</span>
    </div>
  )
}

export default function AvaliacoesTab() {
  const completed = evaluations.filter(e => e.status === 'COMPLETA').length
  const pending = evaluations.length - completed
  const overallAvg = criteria.reduce((sum, c) => sum + c.avg, 0) / criteria.length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-900">{evaluations.length}</p>
          <p className="text-xs text-neutral-500 mt-1">Total</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{completed}</p>
          <p className="text-xs text-green-600 mt-1">Completas</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-700">{pending}</p>
          <p className="text-xs text-yellow-600 mt-1">Pendentes</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Média Geral por Critério</CardTitle>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-4 w-4 fill-yellow-400" />
                <span className="font-bold text-neutral-900">{overallAvg.toFixed(1)}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {criteria.map((c) => (
              <div key={c.name} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-700 text-xs">{c.name}</span>
                  <span className="font-semibold text-xs">{c.avg.toFixed(1)}/5</span>
                </div>
                <Progress value={(c.avg / 5) * 100} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Progresso das Avaliações</CardTitle>
              <Button size="sm" variant="outline">
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Exportar
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-neutral-500">
                <span>Coletadas</span>
                <span>{completed}/{evaluations.length}</span>
              </div>
              <Progress value={(completed / evaluations.length) * 100} />
            </div>
            <div className="space-y-2 mt-4">
              {criteria.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="text-neutral-600 truncate mr-2">{c.name}</span>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= Math.round(c.avg) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-200'}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Avaliações por Reunião</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Horário</TableHead>
                <TableHead>Comprador</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead className="text-center">Média</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {evaluations.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-mono text-sm font-semibold text-[#1b47a0]">{e.time}</TableCell>
                  <TableCell className="text-sm">{e.buyer}</TableCell>
                  <TableCell className="text-sm text-neutral-700">{e.supplier}</TableCell>
                  <TableCell className="text-center">
                    <Stars value={e.avgScore} />
                  </TableCell>
                  <TableCell>
                    <Badge className={e.status === 'COMPLETA' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}>
                      {e.status === 'COMPLETA' ? 'Completa' : 'Pendente'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
