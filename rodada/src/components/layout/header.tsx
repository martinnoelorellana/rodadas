'use client'

import { Menu, Bell } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface HeaderProps {
  onMenuClick: () => void
  userEmail?: string
  userName?: string
}

export function Header({ onMenuClick, userEmail, userName }: HeaderProps) {
  const initials = userName
    ? userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : userEmail?.slice(0, 2).toUpperCase() ?? 'US'

  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1" />

      <button className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 transition-colors relative">
        <Bell className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <div className="hidden sm:block">
          <p className="text-sm font-medium text-neutral-900 leading-none">{userName || 'Usuário'}</p>
          <p className="text-xs text-neutral-500 mt-0.5">{userEmail}</p>
        </div>
      </div>
    </header>
  )
}
