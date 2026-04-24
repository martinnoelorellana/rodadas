import { Zap, Calendar, Users, Search } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { APPOINTMENT_STATUS_LABELS } from '@/lib/utils'

const appointments = [
  { id: '1', time: '08:30', table: 'Mesa 1', buyer: 'AgroTech Ltda', supplier: 'Sementes Brasil SA', status: 'REALIZADO' },
  { id: '2', time: '08:30', table: 'Mesa 2', buyer: 'TechFarm S/A', supplier: 'Irrigação Total ME', status: 'REALIZADO' },
  { id: '3', time: '08:30', table: 'Mesa 3', buyer: 'Cooperativa Norte', supplier: 'Máquinas Agrícolas Ltda', status: 'REALIZADO' },
  { id: '4', time: '09:05', table: 'Mesa 1', buyer: 'AgroTech Ltda', supplier: 'FertilPro Agroquímica', status: 'REALIZADO' },
  { id: '5', time: '09:05', table: 'Mesa 2', buyer: 'Grupo Cerrado Alimentos', supplier: 'BioDefense Agro', status: 'NAO_COMPARECEU' },
  { id: '6', time: '09:40', table: 'Mesa 1', buyer: 'TechFarm S/A', supplier: 'Sementes Brasil SA', status: 'CONFIRMADO' },
  { id: '7', time: '09:40', table: 'Mesa 2', buyer: 'Cooperativa Norte', supplier: 'FertilPro Agroquímica', status: 'CONFIRMADO' },
  { id: '8', time: '10:15', table: 'Mesa 1', buyer: 'Grupo Cerrado Alimentos', supplier: 'Irrigação Total ME', status: 'PENDENTE' },
  { id: '9', time: '10:15', table: 'Mesa 3', buyer: 'AgroTech Ltda', supplier: 'BioDefense Agro', status: 'PENDENTE' },
  { id: '10', time: '10:50', table: 'Mesa 2', buyer: 'TechFarm S/A', supplier: 'Máquinas Agrícolas Ltda', status: 'PENDENTE' },
]

const STATUS_COLORS: Record<string, string> = {
  CONFIRMADO: 'bg-blue-50 text-blue-700',
  CANCELADO: 'bg-red-50 text-red-700',
  REALIZADO: 'bg-green-50 text-green-700',
  NAO_COMPARECEU: 'bg-orange-50 text-orange-700',
  PENDENTE: 'bg-neutral-100 text-neutral-600',
}

export default function AgendamentosTab() {
  const realized = appointments.filter(a => a.status === 'REALIZADO').length
  const confirmed = appointments.filter(a => a.status === 'CONFIRMADO').length
  const pending = appointments.filter(a => a.status === 'PENDENTE').length

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-900">{appointments.length}</p>
          <p className="text-xs text-neutral-500 mt-1">Total</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{realized}</p>
          <p className="text-xs text-green-600 mt-1">Realizados</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-700">{confirmed}</p>
          <p className="text-xs text-blue-600 mt-1">Confirmados</p>
        </div>
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-700">{pending}</p>
          <p className="text-xs text-neutral-500 mt-1">Pendentes</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Buscar empresa..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
          />
        </div>
        <Button size="sm">
          <Zap className="h-4 w-4 mr-2" />
          Gerar Agendamentos
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Horário</TableHead>
                <TableHead>Mesa</TableHead>
                <TableHead>Comprador</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono font-semibold text-[#1b47a0]">{a.time}</TableCell>
                  <TableCell className="text-sm text-neutral-600">{a.table}</TableCell>
                  <TableCell className="text-sm font-medium">{a.buyer}</TableCell>
                  <TableCell className="text-sm text-neutral-700">{a.supplier}</TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[a.status]}>
                      {APPOINTMENT_STATUS_LABELS[a.status]}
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
