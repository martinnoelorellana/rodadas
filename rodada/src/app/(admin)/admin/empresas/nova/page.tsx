'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function NovaEmpresaPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    router.push('/admin/empresas')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/empresas">
          <button className="p-2 rounded-lg hover:bg-neutral-100 transition-colors">
            <ArrowLeft className="h-5 w-5 text-neutral-500" />
          </button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Nova Empresa</h1>
          <p className="text-neutral-500 text-sm mt-1">Cadastre uma nova empresa no sistema</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Dados da Empresa</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-2">
                <Label htmlFor="name">Razão Social *</Label>
                <Input id="name" placeholder="Razão Social da empresa" required />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label htmlFor="tradeName">Nome Fantasia</Label>
                <Input id="tradeName" placeholder="Nome Fantasia" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cnpj">CNPJ *</Label>
                <Input id="cnpj" placeholder="00.000.000/0001-00" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="type">Porte</Label>
                <select id="type" className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1b47a0]">
                  <option value="MEI">MEI</option>
                  <option value="ME">ME</option>
                  <option value="EPP">EPP</option>
                  <option value="MEDIO_PORTE">Médio Porte</option>
                  <option value="GRANDE_PORTE">Grande Porte</option>
                  <option value="MULTINACIONAL">Multinacional</option>
                  <option value="OUTRO">Outro</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" placeholder="(11) 99999-9999" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="contato@empresa.com.br" />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" placeholder="https://www.empresa.com.br" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Endereço</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="cep">CEP</Label>
                <Input id="cep" placeholder="00000-000" />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label htmlFor="street">Logradouro</Label>
                <Input id="street" placeholder="Rua, Av., etc." />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="number">Número</Label>
                <Input id="number" placeholder="123" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="neighborhood">Bairro</Label>
                <Input id="neighborhood" placeholder="Bairro" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="complement">Complemento</Label>
                <Input id="complement" placeholder="Sala, andar..." />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">Cidade *</Label>
                <Input id="city" placeholder="Cidade" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="state">Estado *</Label>
                <Input id="state" placeholder="SP" maxLength={2} required />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Link href="/admin/empresas">
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Salvando...' : 'Salvar Empresa'}
          </Button>
        </div>
      </form>
    </div>
  )
}
