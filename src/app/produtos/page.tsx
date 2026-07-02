'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Product, Category, Condition } from '@/types'
import { getProducts } from '@/firebase/services/products'
import ProductCard from '@/components/market/ProductCard'
import FilterSidebar from '@/components/market/FilterSidebar'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'

interface Filters {
  search: string
  category: Category | ''
  condition: Condition | ''
  orderBy: 'createdAt' | 'price'
  orderDirection: 'asc' | 'desc'
}

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const initialCategory = (searchParams.get('category') as Category) || ''

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: initialCategory,
    condition: '',
    orderBy: 'createdAt',
    orderDirection: 'desc',
  })

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getProducts({
        category: filters.category || undefined,
        condition: filters.condition || undefined,
        orderByField: filters.orderBy,
        orderDirection: filters.orderDirection,
      })
      setProducts(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [filters.category, filters.condition, filters.orderBy, filters.orderDirection])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const filtered = filters.search
    ? products.filter((p) =>
        p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    : products

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Produtos</h1>
        <p className="text-slate-500 text-sm mt-1">{filtered.length} produto(s) encontrado(s)</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-64 flex-shrink-0">
          <FilterSidebar filters={filters} onChange={setFilters} />
        </div>

        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-medium">Nenhum produto encontrado</p>
              <p className="text-sm mt-1">Tente ajustar os filtros</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
