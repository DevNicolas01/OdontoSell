'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { createProduct } from '@/firebase/services/products'
import { Category, Condition } from '@/types'

export default function AnunciarPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: '' as Category | '',
    condition: '' as Condition | '',
  })
  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleImages(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length > 5) {
      setError('Máximo de 5 imagens permitidas.')
      return
    }
    setImages(files)
    setPreviews(files.map((f) => URL.createObjectURL(f)))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!user || !profile) return
    if (images.length === 0) {
      setError('Adicione pelo menos uma imagem.')
      return
    }
    if (!form.category || !form.condition) {
      setError('Selecione categoria e condição.')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      await createProduct(
        {
          title: form.title,
          description: form.description,
          price: parseFloat(form.price),
          category: form.category as Category,
          condition: form.condition as Condition,
          ownerId: user.uid,
          ownerName: profile.name,
          ownerPhone: profile.phone,
        },
        images
      )
      router.push('/perfil')
    } catch {
      setError('Erro ao publicar anúncio. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !user) return null

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Anunciar produto</h1>
      <p className="text-slate-500 text-sm mb-8">Preencha os dados do produto que deseja vender</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">Título do produto</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Ex: Kit de instrumentais para dentística"
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">Descrição</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Descreva o produto, estado de conservação, marca, etc."
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Preço (R$)</label>
            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={(e) => update('price', e.target.value)}
              placeholder="0,00"
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Condição</label>
            <select
              required
              value={form.condition}
              onChange={(e) => update('condition', e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Selecione</option>
              <option value="new">Novo</option>
              <option value="used">Usado</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">Categoria</label>
          <select
            required
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="">Selecione a categoria</option>
            <option value="instrumentais">Instrumentais</option>
            <option value="consumiveis">Consumíveis</option>
            <option value="equipamentos">Equipamentos</option>
            <option value="livros">Livros</option>
            <option value="outros">Outros</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1">
            Fotos <span className="text-slate-400 font-normal">(máx. 5)</span>
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImages}
            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-cyan-50 file:text-cyan-700 file:text-xs file:font-medium"
          />
          {previews.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {previews.map((p, i) => (
                <img key={i} src={p} alt={`Preview ${i + 1}`} className="w-20 h-20 object-cover rounded-lg border border-slate-200" />
              ))}
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors"
        >
          {submitting ? 'Publicando...' : 'Publicar anúncio'}
        </button>
      </form>
    </div>
  )
}
