import Link from 'next/link'

const categories = [
  { label: 'Instrumentais', emoji: '🔧', value: 'instrumentais' },
  { label: 'Consumíveis', emoji: '🧴', value: 'consumiveis' },
  { label: 'Equipamentos', emoji: '⚙️', value: 'equipamentos' },
  { label: 'Livros', emoji: '📚', value: 'livros' },
  { label: 'Outros', emoji: '📦', value: 'outros' },
]

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-cyan-600 to-cyan-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🦷</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            O marketplace dos<br />estudantes de Odontologia
          </h1>
          <p className="text-cyan-100 text-lg mb-8 max-w-xl mx-auto">
            Compre e venda materiais odontológicos novos e usados com segurança entre estudantes da área.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/produtos"
              className="bg-white text-cyan-700 font-bold px-8 py-3 rounded-xl hover:bg-cyan-50 transition-colors"
            >
              Ver produtos
            </Link>
            <Link
              href="/cadastro"
              className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Criar conta grátis
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-y border-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-6 text-center">
          {[
            { value: '100% gratuito', label: 'para estudantes' },
            { value: 'WhatsApp', label: 'contato direto' },
            { value: 'Seguro', label: 'comunidade verificada' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-bold text-cyan-600 text-lg">{s.value}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Navegue por categoria</h2>
        <p className="text-slate-500 mb-8">Encontre exatamente o que você precisa</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.value}
              href={`/produtos?category=${cat.value}`}
              className="bg-white border border-slate-100 hover:border-cyan-300 hover:shadow-md rounded-xl p-5 text-center transition-all group"
            >
              <div className="text-3xl mb-2">{cat.emoji}</div>
              <div className="text-sm font-medium text-slate-700 group-hover:text-cyan-600 transition-colors">
                {cat.label}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cyan-50 border-t border-cyan-100 py-16 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Tem material pra vender?</h2>
        <p className="text-slate-500 mb-6 max-w-sm mx-auto">
          Anuncie gratuitamente e alcance estudantes de todo o Brasil.
        </p>
        <Link
          href="/anunciar"
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-8 py-3 rounded-xl transition-colors inline-block"
        >
          Anunciar agora
        </Link>
      </section>
    </div>
  )
}
