import { Plus, Search, Tags, Package } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const groups = [
  { id: '1', name: 'Sementes e Mudas', description: 'Sementes, mudas e material genético agrícola', ncm: '1209', itemCount: 24, active: true },
  { id: '2', name: 'Máquinas e Equipamentos', description: 'Maquinário agrícola, implementos e peças', ncm: '8432', itemCount: 45, active: true },
  { id: '3', name: 'Defensivos Agrícolas', description: 'Herbicidas, fungicidas, inseticidas e afins', ncm: '3808', itemCount: 38, active: true },
  { id: '4', name: 'Fertilizantes e Corretivos', description: 'Adubos orgânicos, minerais e condicionadores', ncm: '3105', itemCount: 20, active: true },
  { id: '5', name: 'Irrigação', description: 'Sistemas e equipamentos de irrigação', ncm: '8424', itemCount: 16, active: true },
  { id: '6', name: 'Tecnologia e Serviços Digitais', description: 'Software, sensores e serviços de AgTech', ncm: '8517', itemCount: 12, active: true },
  { id: '7', name: 'Nutrição Animal', description: 'Rações, suplementos e aditivos para animais', ncm: '2309', itemCount: 18, active: false },
]

export default function GruposPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Grupos de Itens</h1>
          <p className="text-neutral-500 text-sm mt-1">{groups.length} grupos cadastrados</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Grupo
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="search"
              placeholder="Buscar grupo..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Grupo</TableHead>
                <TableHead>Código NCM</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead className="text-center">Itens</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.map((g) => (
                <TableRow key={g.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Tags className="h-4 w-4 text-blue-500" />
                      </div>
                      <span className="font-medium text-sm">{g.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-neutral-500">{g.ncm}</TableCell>
                  <TableCell className="text-sm text-neutral-500 max-w-xs truncate">{g.description}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <Package className="h-3.5 w-3.5 text-neutral-400" />
                      {g.itemCount}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={g.active ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'}>
                      {g.active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <button className="text-xs text-[#1b47a0] hover:underline">Editar</button>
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
