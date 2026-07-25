"use client"
import { useState, useEffect } from "react"
import { Menu, X, Phone, Calendar } from "lucide-react"
import Motion from "./Motion"

const NAV_LINKS = ["Home", "About", "Services", "Doctors", "Testimonials", "FAQ", "Contact"]

export default function Navbar({ config }: { config: any }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`"fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold font-heading text-primary">SLN Smile Space</a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-foreground/80 hover:text-primary transition-colors font-medium">
              {link}
            </a>
          ))}

          <a href="tel:{config.phone}" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
            <Phone className="w-4 h-4" /> {config.phone}
          </a>
          <a href="#contact" className="bg-primary text-white px-5 py-2.5 rounded-md hover:opacity-90 transition-all font-medium text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Book Appointment
          </a>
        </div>

        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <Motion className="lg:hidden bg-white border-t mt-2 px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="block py-2 text-foreground/80 hover:text-primary">
              {link}
            </a>
          ))}
          <a href="#contact" className="block w-full text-center bg-primary text-white px-5 py-2.5 rounded-md mt-2">
            Book Appointment
          </a>
        </Motion>
      )}
    </nav>
  )
}
