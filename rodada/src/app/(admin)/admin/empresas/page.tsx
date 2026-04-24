import Link from 'next/link'
import { Plus, Search, Building2, MapPin } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const companies = [
  { id: '1', name: 'AgroTech Ltda', cnpj: '12.345.678/0001-90', type: 'EPP', city: 'Ribeirão Preto', state: 'SP', segment: 'Agronegócio', active: true },
  { id: '2', name: 'Cooperativa Norte Paulista', cnpj: '23.456.789/0001-01', type: 'OUTRO', city: 'Barretos', state: 'SP', segment: 'Cooperativismo', active: true },
  { id: '3', name: 'TechFarm S/A', cnpj: '34.567.890/0001-12', type: 'MEDIO_PORTE', city: 'Sertãozinho', state: 'SP', segment: 'Tecnologia Agrícola', active: true },
  { id: '4', name: 'Sementes Brasil SA', cnpj: '56.789.012/0001-34', type: 'GRANDE_PORTE', city: 'Goiânia', state: 'GO', segment: 'Sementes', active: true },
  { id: '5', name: 'Máquinas Agrícolas Ltda', cnpj: '67.890.123/0001-45', type: 'MEDIO_PORTE', city: 'Piracicaba', state: 'SP', segment: 'Maquinário', active: true },
  { id: '6', name: 'FertilPro Agroquímica', cnpj: '78.901.234/0001-56', type: 'EPP', city: 'Uberaba', state: 'MG', segment: 'Agroquímica', active: true },
  { id: '7', name: 'Irrigação Total ME', cnpj: '89.012.345/0001-67', type: 'ME', city: 'Franca', state: 'SP', segment: 'Irrigação', active: false },
  { id: '8', name: 'Grupo Cerrado Alimentos', cnpj: '45.678.901/0001-23', type: 'GRANDE_PORTE', city: 'Uberlândia', state: 'MG', segment: 'Alimentos', active: true },
]

const TYPE_LABELS: Record<string, string> = {
  MEI: 'MEI', ME: 'ME', EPP: 'EPP',
  MEDIO_PORTE: 'Médio Porte', GRANDE_PORTE: 'Grande Porte',
  MULTINACIONAL: 'Multinacional', OUTRO: 'Outro',
}

export default function EmpresasPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Empresas</h1>
          <p className="text-neutral-500 text-sm mt-1">{companies.length} empresas cadastradas</p>
        </div>
        <Link href="/admin/empresas/nova">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Empresa
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="search"
              placeholder="Buscar por nome ou CNPJ..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>CNPJ</TableHead>
                <TableHead>Porte</TableHead>
                <TableHead>Cidade</TableHead>
                <TableHead>Segmento</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-neutral-400" />
                      </div>
                      <span className="font-medium text-sm">{c.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-neutral-500">{c.cnpj}</TableCell>
                  <TableCell className="text-sm text-neutral-600">{TYPE_LABELS[c.type]}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-neutral-600">
                      <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                      {c.city}/{c.state}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-neutral-600">{c.segment}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={c.active ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'}>
                      {c.active ? 'Ativa' : 'Inativa'}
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
