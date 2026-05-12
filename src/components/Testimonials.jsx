import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    rating: 5,
    tag: '5.0 • Living room',
    quote:
      'We couldn\'t be happier with our feature wall. The team was on time, neat and the pattern matches perfectly. Our guests always ask who did the wallpaper.',
    name: 'Priya & Karthik',
    role: 'Homeowners • Saibaba Colony',
  },
  {
    rating: 5,
    tag: '5.0 • Café',
    quote:
      'LuxeWall helped us choose a mural that photographs beautifully for social media. The install was quick, clean and has completely changed our café vibe.',
    name: 'Studio Brew Café',
    role: 'Hospitality project • RS Puram',
  },
  {
    rating: 5,
    tag: '5.0 • Kids\' room',
    quote:
      'They were very patient with our kids\' ideas and finished the room in a day. No mess left behind – just a bright, happy wall.',
    name: 'Anitha',
    role: 'Parent • Vadavalli',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="section-title mb-5">
            What our <span className="italic text-gold">clients</span> are saying.
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base">
            Real feedback from people who trusted us with their walls – from compact
            apartments to large commercial projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ tag, quote, name, role }) => (
            <div
              key={name}
              className="bg-[#f7f5f2] p-8 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative"
            >
              <Quote size={36} className="text-gold/20 absolute top-6 right-6" />
              <p className="text-xs font-semibold text-gold tracking-wide mb-5">
                {tag}
              </p>
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#b8860b" stroke="none" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed italic mb-7">
                "{quote}"
              </p>
              <div className="border-t border-gray-200 pt-5">
                <p className="font-semibold text-dark text-sm">{name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
