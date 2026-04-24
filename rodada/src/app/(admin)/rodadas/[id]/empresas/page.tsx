import { Plus, Building2, Search } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const buyers = [
  { id: '1', name: 'AgroTech Ltda', cnpj: '12.345.678/0001-90', city: 'Ribeirão Preto/SP', items: 8, contacts: 2 },
  { id: '2', name: 'Cooperativa Norte Paulista', cnpj: '23.456.789/0001-01', city: 'Barretos/SP', items: 12, contacts: 3 },
  { id: '3', name: 'TechFarm S/A', cnpj: '34.567.890/0001-12', city: 'Sertãozinho/SP', items: 5, contacts: 1 },
  { id: '4', name: 'Grupo Cerrado Alimentos', cnpj: '45.678.901/0001-23', city: 'Uberlândia/MG', items: 15, contacts: 4 },
]

const suppliers = [
  { id: '5', name: 'Sementes Brasil SA', cnpj: '56.789.012/0001-34', city: 'Goiânia/GO', items: 6, contacts: 2 },
  { id: '6', name: 'Máquinas Agrícolas Ltda', cnpj: '67.890.123/0001-45', city: 'Piracicaba/SP', items: 10, contacts: 3 },
  { id: '7', name: 'FertilPro Agroquímica', cnpj: '78.901.234/0001-56', city: 'Uberaba/MG', items: 8, contacts: 2 },
  { id: '8', name: 'Irrigação Total ME', cnpj: '89.012.345/0001-67', city: 'Franca/SP', items: 4, contacts: 1 },
  { id: '9', name: 'BioDefense Agro', cnpj: '90.123.456/0001-78', city: 'Jaboticabal/SP', items: 7, contacts: 2 },
]

export default function EmpresasTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="search"
              placeholder="Buscar empresa..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
            />
          </div>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Empresa
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-600" />
            <h2 className="font-semibold text-sm text-neutral-900">Compradores</h2>
            <Badge variant="info">{buyers.length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>CNPJ</TableHead>
                <TableHead>Cidade</TableHead>
                <TableHead className="text-center">Itens</TableHead>
                <TableHead className="text-center">Contatos</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {buyers.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell className="text-neutral-500 text-xs font-mono">{c.cnpj}</TableCell>
                  <TableCell className="text-neutral-500 text-sm">{c.city}</TableCell>
                  <TableCell className="text-center text-sm">{c.items}</TableCell>
                  <TableCell className="text-center text-sm">{c.contacts}</TableCell>
                  <TableCell className="text-right">
                    <button className="text-xs text-[#1b47a0] hover:underline">Ver</button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-purple-600" />
            <h2 className="font-semibold text-sm text-neutral-900">Fornecedores</h2>
            <Badge className="bg-purple-50 text-purple-700">{suppliers.length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>CNPJ</TableHead>
                <TableHead>Cidade</TableHead>
                <TableHead className="text-center">Itens</TableHead>
                <TableHead className="text-center">Contatos</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {suppliers.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-neutral-500 text-xs font-mono">{s.cnpj}</TableCell>
                  <TableCell className="text-neutral-500 text-sm">{s.city}</TableCell>
                  <TableCell className="text-center text-sm">{s.items}</TableCell>
                  <TableCell className="text-center text-sm">{s.contacts}</TableCell>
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
