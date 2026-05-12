import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="bg-dark text-gray-400 text-xs py-2 hidden md:block">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href="tel:+918147844618" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone size={12} />
            <span>+91 81478 44618</span>
          </a>
          <a href="mailto:info@luxewallsstudio.com" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail size={12} />
            <span>info@luxewallsstudio.com</span>
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            <span>R.S. Puram, Coimbatore</span>
          </span>
        </div>
        <a
          href="https://wa.me/918147844618?text=Hi%20LuxeWall%2C%20I%27d%20like%20to%20book%20a%20wallpaper%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-green-600 text-white px-3 py-1 text-xs font-medium hover:bg-green-700 transition-colors"
        >
          <MessageCircle size={11} />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  )
}
