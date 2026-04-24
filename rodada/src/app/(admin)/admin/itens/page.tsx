import { Plus, Search, Package } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const items = [
  { id: '1', name: 'Semente de Soja RR1', group: 'Sementes e Mudas', type: 'MATERIAL', ncm: '1201.10.00', active: true },
  { id: '2', name: 'Herbicida Glifosato 480g/L', group: 'Defensivos Agrícolas', type: 'MATERIAL', ncm: '3808.93.21', active: true },
  { id: '3', name: 'Pulverizador Autopropelido 3000L', group: 'Máquinas e Equipamentos', type: 'MATERIAL', ncm: '8424.81.19', active: true },
  { id: '4', name: 'Sistema de Gotejamento para Cana', group: 'Irrigação', type: 'MATERIAL', ncm: '8424.90.10', active: true },
  { id: '5', name: 'Monitoramento de Pragas por Drone', group: 'Tecnologia e Serviços Digitais', type: 'SERVICO', ncm: '8517.62.90', active: true },
  { id: '6', name: 'Fertilizante NPK 15-15-15', group: 'Fertilizantes e Corretivos', type: 'MATERIAL', ncm: '3105.20.10', active: true },
  { id: '7', name: 'Fungicida Azoxistrobina', group: 'Defensivos Agrícolas', type: 'MATERIAL', ncm: '3808.92.29', active: true },
  { id: '8', name: 'Consultoria Agronômica', group: 'Tecnologia e Serviços Digitais', type: 'SERVICO', ncm: '7112.99.00', active: false },
  { id: '9', name: 'Semente de Milho Híbrido', group: 'Sementes e Mudas', type: 'MATERIAL', ncm: '1005.10.10', active: true },
  { id: '10', name: 'Calcário Dolomítico', group: 'Fertilizantes e Corretivos', type: 'MATERIAL', ncm: '2521.00.00', active: true },
]

export default function ItensPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Itens</h1>
          <p className="text-neutral-500 text-sm mt-1">{items.length} itens cadastrados</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Item
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="search"
                placeholder="Buscar item..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
              />
            </div>
            <select className="px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0]">
              <option value="">Todos os grupos</option>
              <option>Sementes e Mudas</option>
              <option>Defensivos Agrícolas</option>
              <option>Máquinas e Equipamentos</option>
              <option>Irrigação</option>
              <option>Fertilizantes e Corretivos</option>
              <option>Tecnologia e Serviços Digitais</option>
            </select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Grupo</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>NCM</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-neutral-100 rounded-md flex items-center justify-center">
                        <Package className="h-3.5 w-3.5 text-neutral-400" />
                      </div>
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-neutral-600">{item.group}</TableCell>
                  <TableCell>
                    <Badge className={item.type === 'MATERIAL' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}>
                      {item.type === 'MATERIAL' ? 'Material' : 'Serviço'}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-neutral-500">{item.ncm}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={item.active ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'}>
                      {item.active ? 'Ativo' : 'Inativo'}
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
