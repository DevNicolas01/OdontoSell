'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { getProductById } from '@/firebase/services/products'
import Skeleton from '@/components/ui/Skeleton'

const categoryLabels: Record<Product['category'], string> = {
  instrumentais: 'Instrumentais',
  consumiveis: 'Consumíveis',
  equipamentos: 'Equipamentos',
  livros: 'Livros',
  outros: 'Outros',
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    async function fetch() {
      const data = await getProductById(id)
      setProduct(data)
      setLoading(false)
    }
    fetch()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
        <Skeleton className="h-80" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-20" />
          <Skeleton className="h-12" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">😕</div>
        <p className="text-slate-500 font-medium">Produto não encontrado</p>
        <Link href="/produtos" className="text-cyan-600 text-sm mt-2 inline-block hover:underline">
          Ver todos os produtos
        </Link>
      </div>
    )
  }

  const whatsappMsg = encodeURIComponent(
    `Olá! Vi o anúncio "${product.title}" no OdontoSell e tenho interesse. Ainda está disponível?`
  )
  const whatsappUrl = `https://wa.me/55${product.ownerPhone.replace(/\D/g, '')}?text=${whatsappMsg}`

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/produtos" className="text-sm text-cyan-600 hover:underline mb-6 inline-flex items-center gap-1">
        ← Voltar aos produtos
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-4">
        {/* Images */}
        <div>
          <div className="relative h-80 bg-slate-100 rounded-xl overflow-hidden mb-3">
            {product.images[activeImage] ? (
              <Image
                src={product.images[activeImage]}
                alt={product.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-5xl">🦷</div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                    i === activeImage ? 'border-cyan-500' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt={`Imagem ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">
            {categoryLabels[product.category]}
          </span>
          <h1 className="text-2xl font-bold text-slate-800 mt-3 mb-2">{product.title}</h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-emerald-600">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              product.condition === 'new'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-amber-100 text-amber-700'
            }`}>
              {product.condition === 'new' ? 'Novo' : 'Usado'}
            </span>
          </div>

          <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-semibold text-slate-700 mb-1">Vendedor</p>
            <p className="text-slate-600">{product.ownerName}</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors text-base"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
            </svg>
            Entrar em contato
          </a>

          <p className="text-xs text-slate-400 text-center mt-3">
            Anunciado em {new Date(product.createdAt).toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  )
}
