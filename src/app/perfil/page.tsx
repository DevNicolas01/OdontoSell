'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { getProducts, deleteProduct } from '@/firebase/services/products'
import { Product } from '@/types'
import ProductCard from '@/components/market/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { logout } from '@/firebase/services/auth'

export default function PerfilPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [user, loading, router])

  useEffect(() => {
    if (!user) return
    async function fetch() {
      const all = await getProducts()
      setProducts(all.filter((p) => p.ownerId === user!.uid))
      setLoadingProducts(false)
    }
    fetch()
  }, [user])

  async function handleDelete(product: Product) {
    if (!confirm('Tem certeza que deseja excluir este anúncio?')) return
    setDeleting(product.id)
    await deleteProduct(product.id, product.images)
    setProducts((prev) => prev.filter((p) => p.id !== product.id))
    setDeleting(null)
  }

  async function handleLogout() {
    await logout()
    router.push('/')
  }

  if (loading || !user) return null

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-slate-100 p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-3xl mb-2">👤</div>
          <h1 className="text-xl font-bold text-slate-800">{profile?.name}</h1>
          <p className="text-slate-500 text-sm">{profile?.email}</p>
          <p className="text-slate-500 text-sm">{profile?.university}</p>
          <p className="text-slate-500 text-sm">{profile?.phone}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/anunciar')}
            className="bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            + Novo anúncio
          </button>
          <button
            onClick={handleLogout}
            className="border border-slate-200 text-slate-500 hover:text-red-500 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Sair
          </button>
        </div>
      </div>

      <h2 className="text-lg font-bold text-slate-800 mb-4">
        Meus anúncios ({products.length})
      </h2>

      {loadingProducts ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">📦</div>
          <p className="font-medium">Você ainda não tem anúncios</p>
          <button
            onClick={() => router.push('/anunciar')}
            className="mt-4 text-cyan-600 text-sm hover:underline"
          >
            Criar primeiro anúncio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              <button
                onClick={() => handleDelete(product)}
                disabled={deleting === product.id}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white text-xs font-semibold px-2 py-1 rounded-lg transition-colors"
              >
                {deleting === product.id ? '...' : 'Excluir'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
