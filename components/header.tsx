"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const services = [
    { name: "Corporate Board Secretarial Services", href: "/services/board-secretarial" },
    { name: "Tax & Business Licensing Services", href: "/services/tax-licensing" },
    { name: "HR Management & Strategy", href: "/services/hr-management" },
    { name: "Legal and Regulatory Training Programs", href: "/services/legal-training" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%201.25.38%20PM-M1ETnMuhWAVGA7Ltyna6LpRIIyQiyZ.jpeg"
                alt="Corporate Services Ltd"
                width={200}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-medium transition-colors" style={{ color: "#1f2937" }}>
              Home
            </Link>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center font-medium transition-colors hover:text-[#8A212B]"
                style={{ color: "#1f2937" }}
              >
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80">
                {services.map((service) => (
                  <DropdownMenuItem key={service.href} asChild>
                    <Link href={service.href} className="text-sm py-3">
                      {service.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/updates"
              className="font-medium transition-colors hover:text-[#8A212B]"
              style={{ color: "#1f2937" }}
            >
              Updates & Events
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-6 py-2 rounded-full">
              <Link href="/#contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link href="/" className="block px-3 py-2 hover:text-[#8A212B]" style={{ color: "#1f2937" }}>
                Home
              </Link>
              <div className="px-3 py-2">
                <div className="font-medium mb-2" style={{ color: "#1f2937" }}>
                  Services
                </div>
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-3 py-1 text-sm hover:text-[#8A212B]"
                    style={{ color: "#374151" }}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
              <Link href="/updates" className="block px-3 py-2 hover:text-[#8A212B]" style={{ color: "#1f2937" }}>
                Updates & Events
              </Link>
              <div className="px-3 py-2">
                <Button asChild className="w-full bg-[#8A212B] hover:bg-[#6B1A22] text-white">
                  <Link href="/#contact">Get in Touch</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
