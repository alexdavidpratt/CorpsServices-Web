import Image from "next/image"
import { MapPin, Phone, Mail, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_png%20%281%29-yBnGjRblcucLBMcuftv0QRLCWhCHX6.png"
              alt="Corporate Services Ltd - Diligence, Efficiency, Quality"
              width={300}
              height={100}
              className="h-20 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-gray-300 mb-6 max-w-md">
              Since 2012, Corporate Services Ltd has been empowering businesses in The Gambia with comprehensive
              corporate solutions and HR services. Your trusted partner in corporate success.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#8A212B] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#8A212B]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#8A212B]">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-[#8A212B] mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  136 Kairaba Avenue, Fajara Booster Station
                  <br />
                  Kanifing Municipality
                  <br />
                  P.O. Box 907, Banjul, The Gambia
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#8A212B]" />
                <p className="text-gray-300 text-sm">+220 2004125</p>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#8A212B]" />
                <p className="text-gray-300 text-sm">info@corpservices.ltd</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Corporate Services Ltd. All rights reserved. |{" "}
            <span className="text-[#8A212B]">Diligence, Efficiency, Quality.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
