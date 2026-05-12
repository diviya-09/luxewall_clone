import { CheckCircle2 } from 'lucide-react'

const bullets = [
  'Specialists in living rooms, bedrooms, kids rooms, cafés and office feature walls.',
  'Options for textured, geometric, botanical, marble, mural and kids wallpapers.',
  'Guidance on pairing wallpaper with paint, furniture, panelling and ceiling design.',
  'Service radius covering key neighbourhoods across Coimbatore and nearby areas.',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80"
              alt="LuxeWall wallpaper studio – Coimbatore"
              className="w-full h-[520px] object-cover"
            />
            {/* Accent box */}
            <div className="absolute -bottom-6 -right-6 bg-gold w-40 h-40 -z-10"></div>
            <div className="absolute -top-6 -left-6 border-2 border-gold/20 w-40 h-40 -z-10"></div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="section-label mb-4">About LuxeWall</p>
            <h2 className="section-title mb-6">
              Crafting beautiful spaces,{' '}
              <span className="italic text-gold">one wall</span> at a time.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              With a keen eye for design and attention to detail, we help Coimbatore
              homes and businesses choose wallpapers that feel like they were made for
              their space.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From modern prints to timeless textures, LuxeWall curates wallpapers that
              match your light, furniture and lifestyle. We do not just sell rolls – we
              guide you through patterns, colours and finishes until the wall feels
              right. Our team manages everything: site visits, wall preparation,
              installation and finishing touches. You get a smooth, hotel‑style result
              without the mess and stress of managing multiple vendors.
            </p>

            <ul className="flex flex-col gap-3 mb-10">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-gold">Get a Free Consultation</a>
          </div>
        </div>
      </div>
    </section>
  )
}
