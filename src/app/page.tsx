'use client'

import React, { useState, useEffect } from 'react'
import Motion from '../components/Motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Doctors from '../components/Doctors'
import Technology from '../components/Technology'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import GoogleMap from '../components/GoogleMap'
import Footer from '../components/Footer'
import WhatsAppCTA from '../components/WhatsAppCTA'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  const siteConfig = {
    clinicName: "SLN Smile Space",
    phone: "+916302995308",
    email: "",
    address: "25-40-6/2, E Anandbagh Main Rd, Opposite HDFC Bank, Malkajgiri",
    city: "Hyderabad",
    pincode: "500047",
    rating: "4.5",
    waLink: "https://wa.me/916302995308",
    designFamily: "Luxury Medical",
    navType: "Sticky",
    heroType: "Curved Hero",
    servicesType: "Hex Cards",
    footerType: "4-column",
    colors: {"primary": "#1B2A4A", "primary_light": "#2C4270", "secondary": "#D4AF37", "secondary_light": "#E8C95A", "accent": "#C4952A", "bg": "#F8F6F1", "bg_dark": "#0F1729", "fg": "#1E293B", "fg_muted": "#64748B", "border": "#E2E8F0", "white": "#FFFFFF"},
  }

  return (
    <main id="main-content" className="min-h-screen bg-bg-site text-foreground">
      <Navbar config={siteConfig} />
      <Hero config={siteConfig} />
      <About config={siteConfig} />
      <Services config={siteConfig} />
      <Doctors config={siteConfig} />
      <Technology config={siteConfig} />
      <Testimonials config={siteConfig} />
      <Gallery config={siteConfig} />
      <FAQ config={siteConfig} />
      <Contact config={siteConfig} />
      <GoogleMap config={siteConfig} />
      <Footer config={siteConfig} />
      <WhatsAppCTA config={siteConfig} />
    </main>
  )
}
