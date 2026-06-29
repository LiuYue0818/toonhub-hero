import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FIGURINES } from '../data/products'

export default function Collection() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen pt-28 pb-16 px-4 sm:px-8">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-10 sm:mb-14">
        <h1
          className="text-3xl sm:text-5xl font-bold uppercase tracking-tight mb-3"
          style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em' }}
        >
          Collection
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-lg">
          Discover our curated selection of premium 3D-crafted figurines. Each piece is a unique work of art, designed to inspire.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {FIGURINES.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
            className="group relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundColor: item.bg }}
          >
            {/* Image */}
            <div className="aspect-[3/4] flex items-end justify-center p-4 sm:p-6 overflow-hidden">
              <img
                src={item.src}
                alt={item.name}
                className="w-full max-h-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                draggable={false}
              />
            </div>

            {/* Card Content */}
            <div className="p-4 sm:p-5 bg-black/40 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3
                  className="text-base sm:text-lg font-bold uppercase"
                  style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.01em' }}
                >
                  {item.name}
                </h3>
                <span className="text-base sm:text-lg font-bold whitespace-nowrap">
                  ${item.price}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/55 line-clamp-2 mb-3">
                {item.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-white/40">
                  {item.edition}
                </span>
                <span className="flex items-center gap-1 text-[10px] sm:text-xs text-white/70">
                  View <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto mt-14 sm:mt-20 text-center">
        <p className="text-white/50 text-sm mb-4">Can't find what you're looking for?</p>
        <Link
          to="/"
          className="inline-block px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-wider text-black bg-white hover:bg-white/85 transition-colors duration-200"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

