'use client'

import { Category, Condition } from '@/types'

interface Filters {
  search: string
  category: Category | ''
  condition: Condition | ''
  orderBy: 'createdAt' | 'price'
  orderDirection: 'asc' | 'desc'
}

interface FilterSidebarProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

export default function FilterSidebar({ filters, onChange }: FilterSidebarProps) {
  function update(partial: Partial<Filters>) {
    onChange({ ...filters, ...partial })
  }

  return (
    <aside className="bg-white rounded-xl border border-slate-100 p-5 space-y-5 h-fit">
      <h2 className="font-semibold text-slate-700">Filtros</h2>

      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">Buscar</label>
        <input
          type="text"
          placeholder="Nome do produto..."
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">Categoria</label>
        <select
          value={filters.category}
          onChange={(e) => update({ category: e.target.value as Category | '' })}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="">Todas</option>
          <option value="instrumentais">Instrumentais</option>
          <option value="consumiveis">Consumíveis</option>
          <option value="equipamentos">Equipamentos</option>
          <option value="livros">Livros</option>
          <option value="outros">Outros</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">Condição</label>
        <select
          value={filters.condition}
          onChange={(e) => update({ condition: e.target.value as Condition | '' })}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="">Todas</option>
          <option value="new">Novo</option>
          <option value="used">Usado</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">Ordenar por</label>
        <select
          value={`${filters.orderBy}-${filters.orderDirection}`}
          onChange={(e) => {
            const [field, dir] = e.target.value.split('-')
            update({ orderBy: field as 'createdAt' | 'price', orderDirection: dir as 'asc' | 'desc' })
          }}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="createdAt-desc">Mais recentes</option>
          <option value="createdAt-asc">Mais antigos</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
        </select>
      </div>

      <button
        onClick={() => onChange({ search: '', category: '', condition: '', orderBy: 'createdAt', orderDirection: 'desc' })}
        className="w-full text-sm text-slate-500 hover:text-red-500 transition-colors underline"
      >
        Limpar filtros
      </button>
    </aside>
  )
}
