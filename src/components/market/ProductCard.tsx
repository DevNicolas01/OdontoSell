import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'

const categoryLabels: Record<Product['category'], string> = {
  instrumentais: 'Instrumentais',
  consumiveis: 'Consumíveis',
  equipamentos: 'Equipamentos',
  livros: 'Livros',
  outros: 'Outros',
}

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]

  return (
    <Link href={`/produtos/${product.id}`} className="group bg-white rounded-xl border border-slate-100 hover:border-cyan-200 hover:shadow-md transition-all overflow-hidden flex flex-col">
      <div className="relative h-48 bg-slate-100">
        {image ? (
          <Image
            src={image}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl">🦷</div>
        )}
        <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full ${
          product.condition === 'new'
            ? 'bg-emerald-100 text-emerald-700'
            : 'bg-amber-100 text-amber-700'
        }`}>
          {product.condition === 'new' ? 'Novo' : 'Usado'}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-cyan-600 font-medium mb-1">
          {categoryLabels[product.category]}
        </span>
        <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-cyan-600 transition-colors">
          {product.title}
        </h3>
        <p className="text-slate-400 text-xs mb-3 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-emerald-600">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
          <span className="text-xs text-slate-400">{product.ownerName.split(' ')[0]}</span>
        </div>
      </div>
    </Link>
  )
}
