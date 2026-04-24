'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function NovaRodadaPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    router.push('/admin/rodadas/1/empresas')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/rodadas">
          <button className="p-2 rounded-lg hover:bg-neutral-100 transition-colors">
            <ArrowLeft className="h-5 w-5 text-neutral-500" />
          </button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Nova Rodada</h1>
          <p className="text-neutral-500 text-sm mt-1">Preencha as informações para criar uma nova rodada</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Informações Gerais</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nome da Rodada *</Label>
              <Input id="name" placeholder="Ex: Rodada de Agronegócio 2026" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Descrição</Label>
              <textarea
                id="description"
                rows={3}
                placeholder="Descreva o objetivo e o público-alvo da rodada..."
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1b47a0] focus:border-transparent resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="date">Data do Evento *</Label>
                <Input id="date" type="date" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="capacity">Capacidade (reuniões)</Label>
                <Input id="capacity" type="number" min="1" placeholder="Ex: 60" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Local</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="venue">Nome do Local</Label>
              <Input id="venue" placeholder="Ex: Centro de Convenções – Ribeirão Preto/SP" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="city">Cidade</Label>
                <Input id="city" placeholder="Ribeirão Preto" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="state">Estado</Label>
                <Input id="state" placeholder="SP" maxLength={2} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Endereço</Label>
              <Input id="address" placeholder="Rua, número, bairro..." />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Configurações das Reuniões</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="duration">Duração (min)</Label>
                <Input id="duration" type="number" min="5" defaultValue="30" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="interval">Intervalo (min)</Label>
                <Input id="interval" type="number" min="0" defaultValue="5" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tables">Mesas simultâneas</Label>
                <Input id="tables" type="number" min="1" defaultValue="10" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Link href="/admin/rodadas">
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Criando...' : 'Criar Rodada'}
          </Button>
        </div>
      </form>
    </div>
  )
}
