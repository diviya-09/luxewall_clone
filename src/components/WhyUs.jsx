import { Zap, Palette, Users, BadgeDollarSign } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Smart Work',
    desc: 'Efficient process with minimal disruption to your daily life. We plan, prepare and deliver on schedule.',
  },
  {
    icon: Palette,
    title: 'Unique Design',
    desc: 'Curated patterns and textures sourced from premium catalogues. Every recommendation is personalised.',
  },
  {
    icon: Users,
    title: 'Skilled Team',
    desc: 'Trained wallpaper installers based in Coimbatore with years of hands-on experience across all wall types.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Best Pricing',
    desc: "Transparent quotes with no hidden costs. You know exactly what you are paying for before work begins.",
  },
]

export default function WhyUs() {
  return (
    <section id="why-choose" className="py-24 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-4">
            Why choose us?
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Quality work that meets{' '}
            <span className="italic text-gold">your expectations.</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-xl mx-auto text-base">
            We are professional, we use quality material, and we aim for 100% customer
            satisfaction on every single project.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="border border-white/10 p-7 hover:border-gold/50 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 border border-gold/40 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                <Icon size={22} className="text-gold group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-white mb-3">
                {title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
