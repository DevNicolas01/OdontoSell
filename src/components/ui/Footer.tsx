import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🦷</span>
          <span className="font-bold text-cyan-600">OdontoSell</span>
          <span className="text-slate-400 text-sm ml-2">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="/produtos" className="hover:text-cyan-600 transition-colors">Produtos</Link>
          <Link href="/anunciar" className="hover:text-cyan-600 transition-colors">Anunciar</Link>
          <Link href="/cadastro" className="hover:text-cyan-600 transition-colors">Cadastrar</Link>
        </div>
      </div>
    </footer>
  )
}
