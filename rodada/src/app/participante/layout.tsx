'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, CalendarDays, Star, BookOpen, Bell, ChevronDown, LogOut, User
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const NAV_ITEMS = [
  { href: '/participante/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/participante/agenda', label: 'Minha Agenda', icon: CalendarDays },
  { href: '/participante/avaliacoes', label: 'Avaliações', icon: Star, badge: 3 },
  { href: '/participante/books', label: 'Books', icon: BookOpen },
]

export default function ParticipanteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/participante/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1b47a0] flex items-center justify-center">
              <span className="text-white font-black text-sm tracking-tight">R</span>
            </div>
            <div className="leading-none">
              <span className="text-white/0 block" style={{ fontSize: '9px' }}>InterAtiva</span>
              <span className="text-base font-black text-[#1b47a0] tracking-wide">RODADA</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-neutral-100 transition-colors">
              <Bell className="h-5 w-5 text-neutral-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-full hover:bg-neutral-100 transition-colors"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-[#1b47a0] text-white text-xs font-bold">MA</AvatarFallback>
                </Avatar>
                <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
              </button>

              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-neutral-200 z-40 overflow-hidden">
                    <div className="px-4 py-3 border-b border-neutral-100 bg-neutral-50">
                      <p className="text-sm font-semibold text-neutral-800">Marcos Almeida</p>
                      <p className="text-xs text-neutral-500">marcos@colheitatech.com.br</p>
                      <Badge className="mt-1 bg-purple-50 text-purple-700 text-xs">Fornecedor</Badge>
                    </div>
                    <nav className="py-1">
                      <a href="#" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50">
                        <User className="h-4 w-4 text-neutral-400" />
                        Meu Perfil
                      </a>
                      <a href="/login" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                        <LogOut className="h-4 w-4" />
                        Sair
                      </a>
                    </nav>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-5 pb-24">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-200 shadow-lg">
        <div className="max-w-2xl mx-auto grid grid-cols-4 h-16">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 transition-colors relative ${
                  isActive ? 'text-[#1b47a0]' : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#1b47a0] rounded-full" />
                )}
                <div className="relative">
                  <Icon className={`h-5 w-5 ${isActive ? 'text-[#1b47a0]' : 'text-neutral-400'}`} />
                  {item.badge && !isActive && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium leading-none ${isActive ? 'text-[#1b47a0]' : 'text-neutral-400'}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
