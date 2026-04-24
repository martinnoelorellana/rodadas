import { Plus, Search, UserCheck, UserX, Mail } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { PARTICIPATION_TYPE_LABELS } from '@/lib/utils'

const participants = [
  { id: '1', name: 'Marcos Almeida', cpf: '123.456.789-00', company: 'Sementes Brasil SA', role: 'FORNECEDOR', email: 'marcos@sementesbrasil.com.br', credentialed: true },
  { id: '2', name: 'Ana Costa', cpf: '234.567.890-11', company: 'AgroTech Ltda', role: 'COMPRADOR', email: 'ana@agrotech.com.br', credentialed: true },
  { id: '3', name: 'Roberto Lima', cpf: '345.678.901-22', company: 'Cooperativa Norte Paulista', role: 'COMPRADOR', email: 'roberto@cooperativa.com.br', credentialed: false },
  { id: '4', name: 'Julia Santos', cpf: '456.789.012-33', company: 'Máquinas Agrícolas Ltda', role: 'FORNECEDOR', email: 'julia@maquinas.com.br', credentialed: true },
  { id: '5', name: 'Pedro Ferreira', cpf: '567.890.123-44', company: 'TechFarm S/A', role: 'COMPRADOR', email: 'pedro@techfarm.com.br', credentialed: false },
  { id: '6', name: 'Carla Mendes', cpf: '678.901.234-55', company: 'FertilPro Agroquímica', role: 'FORNECEDOR', email: 'carla@fertilpro.com.br', credentialed: true },
  { id: '7', name: 'Lucas Oliveira', cpf: '789.012.345-66', company: 'BioDefense Agro', role: 'FORNECEDOR', email: 'lucas@biodefense.com.br', credentialed: false },
  { id: '8', name: 'Fernanda Rocha', cpf: '890.123.456-77', company: 'Grupo Cerrado Alimentos', role: 'COMPRADOR', email: 'fernanda@cerrado.com.br', credentialed: true },
]

const ROLE_COLORS: Record<string, string> = {
  COMPRADOR: 'bg-blue-50 text-blue-700',
  FORNECEDOR: 'bg-purple-50 text-purple-700',
  PATROCINADOR: 'bg-yellow-50 text-yellow-700',
  FACILITADOR: 'bg-green-50 text-green-700',
  ORGANIZADOR: 'bg-orange-50 text-orange-700',
}

export default function ParticipantesTab() {
  const credentialed = participants.filter(p => p.credentialed).length

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-neutral-900">{participants.length}</p>
          <p className="text-xs text-neutral-500 mt-1">Total de Participantes</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <UserCheck className="h-4 w-4 text-green-600" />
            <p className="text-2xl font-bold text-green-700">{credentialed}</p>
          </div>
          <p className="text-xs text-green-600 mt-0.5">Credenciados</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <UserX className="h-4 w-4 text-red-500" />
            <p className="text-2xl font-bold text-red-600">{participants.length - credentialed}</p>
          </div>
          <p className="text-xs text-red-500 mt-0.5">Pendentes</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Buscar participante..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Mail className="h-4 w-4 mr-2" />
            Convidar
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Adicionar
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Participante</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Papel</TableHead>
                <TableHead className="text-center">Credenciamento</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {participants.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="bg-[#1b47a0] text-white text-xs font-bold">
                          {p.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-neutral-900">{p.name}</p>
                        <p className="text-xs text-neutral-400">{p.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-neutral-500">{p.cpf}</TableCell>
                  <TableCell className="text-sm text-neutral-700">{p.company}</TableCell>
                  <TableCell>
                    <Badge className={ROLE_COLORS[p.role] ?? 'bg-gray-100 text-gray-700'}>
                      {PARTICIPATION_TYPE_LABELS[p.role] ?? p.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {p.credentialed ? (
                      <UserCheck className="h-4 w-4 text-green-500 mx-auto" />
                    ) : (
                      <UserX className="h-4 w-4 text-red-400 mx-auto" />
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <button className="text-xs text-[#1b47a0] hover:underline">Ver</button>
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
