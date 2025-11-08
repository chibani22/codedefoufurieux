"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-border sticky top-0 z-40 bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
            alt="PASSERELLE Logo"
            className="h-8 w-auto opacity-90 hover:opacity-100 transition"
          />
          <span className="text-xl font-bold gradient-accent-text">PASSERELLE</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="/" className="text-sm hover:text-primary transition">
            Accueil
          </a>
          <a href="/formations" className="text-sm hover:text-primary transition">
            Formations
          </a>
          <a href="/apropos" className="text-sm hover:text-primary transition">
            À propos
          </a>
          <a href="/contact" className="text-sm hover:text-primary transition">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-2">
          <Link href="/connexion">
            <Button variant="outline" size="sm">
              Connexion
            </Button>
          </Link>
          <Link href="/inscription">
            <Button size="sm" className="gradient-accent-button text-white border-0">
              S'inscrire
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border p-4 space-y-4">
          <a href="/" className="block text-sm hover:text-primary transition">
            Accueil
          </a>
          <a href="/formations" className="block text-sm hover:text-primary transition">
            Formations
          </a>
          <a href="/apropos" className="block text-sm hover:text-primary transition">
            À propos
          </a>
          <a href="/contact" className="block text-sm hover:text-primary transition">
            Contact
          </a>
          <div className="flex gap-2 pt-4 border-t border-border">
            <Link href="/connexion" className="flex-1">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Connexion
              </Button>
            </Link>
            <Link href="/inscription" className="flex-1">
              <Button size="sm" className="w-full gradient-accent-button text-white border-0">
                S'inscrire
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
