'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { registerWithEmail } from '@/firebase/services/auth'

export default function CadastroPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', university: '', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerWithEmail(form.email, form.password, {
        name: form.name,
        university: form.university,
        phone: form.phone,
      })
      router.push('/produtos')
    } catch (err: unknown) {
      if (err instanceof Error && err.message.includes('email-already-in-use')) {
        setError('Este e-mail já está cadastrado.')
      } else {
        setError('Erro ao criar conta. Tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🦷</div>
          <h1 className="text-2xl font-bold text-slate-800">Criar conta</h1>
          <p className="text-slate-500 text-sm mt-1">Grátis para estudantes de Odontologia</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: 'Nome completo', field: 'name', type: 'text', placeholder: 'Seu nome' },
            { label: 'E-mail', field: 'email', type: 'email', placeholder: 'seu@email.com' },
            { label: 'Senha', field: 'password', type: 'password', placeholder: 'Mínimo 6 caracteres' },
            { label: 'Universidade', field: 'university', type: 'text', placeholder: 'Nome da sua faculdade' },
            { label: 'WhatsApp', field: 'phone', type: 'tel', placeholder: '(11) 99999-9999' },
          ].map(({ label, field, type, placeholder }) => (
            <div key={field}>
              <label className="text-sm font-medium text-slate-700 block mb-1">{label}</label>
              <input
                type={type}
                required
                minLength={field === 'password' ? 6 : undefined}
                value={form[field as keyof typeof form]}
                onChange={(e) => update(field, e.target.value)}
                placeholder={placeholder}
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          ))}

          {error && (
            <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors"
          >
            {loading ? 'Criando conta...' : 'Criar conta grátis'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Já tem conta?{' '}
          <Link href="/login" className="text-cyan-600 font-semibold hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
