import { Plus, Search, Users } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const users = [
  { id: '1', name: 'Carlos Henrique', email: 'carlos@interativa.com.br', role: 'ADMIN', lastLogin: '22/04/2026 08:30', active: true },
  { id: '2', name: 'Mariana Silva', email: 'mariana@interativa.com.br', role: 'GESTOR', lastLogin: '21/04/2026 17:12', active: true },
  { id: '3', name: 'Marcos Almeida', email: 'marcos@colheitatech.com.br', role: 'PARTICIPANTE', lastLogin: '22/04/2026 08:05', active: true },
  { id: '4', name: 'Ana Costa', email: 'ana@agrotech.com.br', role: 'PARTICIPANTE', lastLogin: '22/04/2026 07:58', active: true },
  { id: '5', name: 'Roberto Lima', email: 'roberto@cooperativa.com.br', role: 'PARTICIPANTE', lastLogin: '20/04/2026 14:30', active: true },
  { id: '6', name: 'Fernanda Rocha', email: 'fernanda@cerrado.com.br', role: 'PARTICIPANTE', lastLogin: '19/04/2026 09:15', active: false },
]

const ROLE_COLORS: Record<string, string> = {
  ADMIN: 'bg-red-50 text-red-700',
  GESTOR: 'bg-orange-50 text-orange-700',
  PARTICIPANTE: 'bg-blue-50 text-blue-700',
}

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Administrador',
  GESTOR: 'Gestor',
  PARTICIPANTE: 'Participante',
}

export default function UsuariosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Usuários</h1>
          <p className="text-neutral-500 text-sm mt-1">{users.length} usuários cadastrados</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Convidar Usuário
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type="search"
                placeholder="Buscar usuário..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent"
              />
            </div>
            <select className="px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#1b47a0]">
              <option value="">Todos os perfis</option>
              <option>Administrador</option>
              <option>Gestor</option>
              <option>Participante</option>
            </select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead>Último Acesso</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-[#1b47a0] text-white text-xs font-bold">
                          {u.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-neutral-900">{u.name}</p>
                        <p className="text-xs text-neutral-400">{u.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={ROLE_COLORS[u.role]}>{ROLE_LABELS[u.role]}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-neutral-500">{u.lastLogin}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={u.active ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'}>
                      {u.active ? 'Ativo' : 'Inativo'}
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
