'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { logout } from '@/firebase/services/auth'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { user, profile } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  async function handleLogout() {
    await logout()
    router.push('/')
  }

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🦷</span>
            <span className="font-bold text-cyan-600 text-lg">OdontoSell</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/produtos" className="text-slate-600 hover:text-cyan-600 font-medium transition-colors">
              Produtos
            </Link>
            {user ? (
              <>
                <Link href="/anunciar" className="text-slate-600 hover:text-cyan-600 font-medium transition-colors">
                  Anunciar
                </Link>
                <Link href="/perfil" className="text-slate-600 hover:text-cyan-600 font-medium transition-colors">
                  Perfil
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm text-slate-500 hover:text-red-500 transition-colors"
                >
                  Sair
                </button>
                <span className="text-sm text-slate-400">Olá, {profile?.name?.split(' ')[0]}</span>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-600 hover:text-cyan-600 font-medium transition-colors">
                  Entrar
                </Link>
                <Link
                  href="/cadastro"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Cadastrar
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 border-t border-slate-100 pt-3">
            <Link href="/produtos" onClick={() => setMenuOpen(false)} className="text-slate-600 font-medium">Produtos</Link>
            {user ? (
              <>
                <Link href="/anunciar" onClick={() => setMenuOpen(false)} className="text-slate-600 font-medium">Anunciar</Link>
                <Link href="/perfil" onClick={() => setMenuOpen(false)} className="text-slate-600 font-medium">Perfil</Link>
                <button onClick={handleLogout} className="text-left text-red-500 font-medium">Sair</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="text-slate-600 font-medium">Entrar</Link>
                <Link href="/cadastro" onClick={() => setMenuOpen(false)} className="text-cyan-600 font-semibold">Cadastrar</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
