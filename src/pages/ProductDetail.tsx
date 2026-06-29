import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ShoppingBag, Truck, Shield } from 'lucide-react'
import { FIGURINES } from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = FIGURINES.find((f) => f.id === Number(id))

  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!product) {
    return (
      <div className="bg-[#0a0a0a] text-white min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Anton', sans-serif" }}>
          Figurine Not Found
        </h1>
        <Link to="/collection" className="text-white/60 hover:text-white underline">
          Back to Collection
        </Link>
      </div>
    )
  }

  // Get adjacent products for "you may also like"
  const others = FIGURINES.filter((f) => f.id !== product.id).slice(0, 3)

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen pt-24 pb-16 px-4 sm:px-8">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/40 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={14} /> Back
        </button>
      </div>

      {/* Main Product Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
        {/* Image Side */}
        <div
          className="relative rounded-3xl overflow-hidden flex items-end justify-center"
          style={{ backgroundColor: product.bg, minHeight: '500px', maxHeight: '640px' }}
        >
          {/* Ghost text */}
          <div className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none" style={{ top: '10%' }}>
            <span
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(60px, 18vw, 180px)',
                fontWeight: 900,
                color: 'white',
                opacity: 0.15,
                lineHeight: 1,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              {product.name}
            </span>
          </div>
          <img
            src={product.src}
            alt={product.name}
            className="relative w-full h-full object-contain object-bottom p-8"
            draggable={false}
            style={{ maxHeight: '640px' }}
          />
        </div>

        {/* Info Side */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-widest text-white/40 mb-2">
            {product.edition}
          </span>
          <h1
            className="text-4xl sm:text-5xl uppercase mb-4"
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em', lineHeight: 1 }}
          >
            {product.name}
          </h1>
          <div className="text-2xl font-bold mb-6">${product.price.toFixed(2)}</div>

          <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { label: 'Dimensions', value: product.dimensions },
              { label: 'Material', value: product.material },
              { label: 'Release Year', value: String(product.releaseYear) },
              { label: 'Edition', value: product.edition },
            ].map((spec) => (
              <div key={spec.label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="text-[10px] uppercase tracking-wider text-white/35 mb-1">
                  {spec.label}
                </div>
                <div className="text-sm text-white/80">{spec.value}</div>
              </div>
            ))}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-white/15 rounded-full overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold uppercase tracking-wider transition-colors duration-200"
              style={{
                backgroundColor: added ? '#6BBF7A' : 'white',
                color: added ? 'white' : 'black',
              }}
            >
              {added ? (
                <><Check size={16} /> Added!</>
              ) : (
                <><ShoppingBag size={16} /> Add to Cart — ${(product.price * qty).toFixed(2)}</>
              )}
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/40">
            <span className="flex items-center gap-2"><Truck size={14} /> Free shipping worldwide</span>
            <span className="flex items-center gap-2"><Shield size={14} /> 2-year warranty</span>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="max-w-6xl mx-auto mt-16 sm:mt-24">
        <h2
          className="text-xl sm:text-3xl uppercase mb-6 sm:mb-8"
          style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em' }}
        >
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {others.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: item.bg }}
            >
              <div className="aspect-[3/4] flex items-end justify-center p-4 sm:p-6 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full max-h-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                  draggable={false}
                />
              </div>
              <div className="p-4 bg-black/40 backdrop-blur-sm flex items-center justify-between">
                <span className="text-sm font-bold uppercase" style={{ fontFamily: "'Anton', sans-serif" }}>
                  {item.name}
                </span>
                <ArrowRight size={14} className="text-white/60 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
