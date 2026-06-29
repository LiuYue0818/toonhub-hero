import { Link } from 'react-router-dom'
import { Sparkles, Award, Globe, Heart } from 'lucide-react'

const STATS = [
  { icon: Sparkles, label: 'Figurines Crafted', value: '12,000+' },
  { icon: Award, label: 'Design Awards', value: '23' },
  { icon: Globe, label: 'Countries Shipped', value: '45+' },
  { icon: Heart, label: 'Happy Collectors', value: '8,500+' },
]

const TIMELINE = [
  { year: '2019', title: 'The Beginning', desc: 'TOONHUB was founded by a group of 3D artists with a shared passion for collectible art.' },
  { year: '2021', title: 'First Collection', desc: 'Launched our inaugural line of premium figurines, selling out within 48 hours.' },
  { year: '2023', title: 'Global Expansion', desc: 'Expanded to international markets, partnering with collectors and retailers worldwide.' },
  { year: '2024', title: 'New Era', desc: 'Pioneering new manufacturing techniques with sustainable materials and cutting-edge 3D printing.' },
]

export default function About() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen pt-28 pb-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16 sm:mb-24">
          <h1
            className="text-4xl sm:text-7xl uppercase mb-6"
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em', lineHeight: 1 }}
          >
            Crafting Worlds,<br />One Figure at a Time
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            TOONHUB is where imagination meets craftsmanship. We design, sculpt, and produce premium collectible figurines that bring characters to life — from concept sketch to your shelf.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-24">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 text-center"
            >
              <stat.icon className="mx-auto mb-3 text-white/70" size={24} strokeWidth={1.75} />
              <div
                className="text-2xl sm:text-3xl font-bold mb-1"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/40">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-16 sm:mb-24">
          <h2
            className="text-2xl sm:text-4xl uppercase mb-8 sm:mb-12"
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em' }}
          >
            Our Journey
          </h2>
          <div className="space-y-0">
            {TIMELINE.map((item, idx) => (
              <div key={item.year} className="flex gap-4 sm:gap-8 group">
                {/* Line + Dot */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-3 h-3 rounded-full border-2 border-white/30 group-hover:border-white transition-colors flex-shrink-0 mt-2"
                  />
                  {idx < TIMELINE.length - 1 && (
                    <div className="w-px flex-1 bg-white/10 mt-2 min-h-[60px]" />
                  )}
                </div>
                {/* Content */}
                <div className="pb-8 sm:pb-10">
                  <div
                    className="text-lg sm:text-xl font-bold text-white/90 mb-1"
                    style={{ fontFamily: "'Anton', sans-serif" }}
                  >
                    {item.year} — {item.title}
                  </div>
                  <p className="text-sm sm:text-base text-white/50 leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-16 sm:mb-24">
          <h2
            className="text-2xl sm:text-4xl uppercase mb-8 sm:mb-12"
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: '-0.02em' }}
          >
            What We Believe
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {[
              { title: 'Art First', desc: 'Every figurine begins as a hand-drawn concept. Technology serves the art, never the other way around.' },
              { title: 'Quality Obsessed', desc: 'We reject pieces with imperfections invisible to most. Our standards are unreasonable, and we like it that way.' },
              { title: 'Community Driven', desc: 'Our collectors shape what we make. Their feedback, passion, and creativity fuel every new release.' },
            ].map((v) => (
              <div key={v.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold uppercase mb-2" style={{ fontFamily: "'Anton', sans-serif" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/collection"
            className="inline-block px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-wider text-black bg-white hover:bg-white/85 transition-colors duration-200"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </div>
  )
}
