import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

const featuredServices = [
  {
    title: "Corporate Board Secretarial Services",
    description:
      "Efficient support for corporate governance and board operations with comprehensive compliance management.",
    image: "/professional-black-business-executives-in-corporat.jpg",
    href: "/services/board-secretarial",
  },
  {
    title: "Tax & Business Licensing Services",
    description:
      "Complete tax management and business licensing solutions to keep your company compliant and operational.",
    image: "/professional-black-accountant-working-on-tax-docum.jpg",
    href: "/services/tax-licensing",
  },
  {
    title: "HR Management & Strategy",
    description:
      "Strategic human resource solutions to build and manage your workforce effectively for sustainable growth.",
    image: "/black-hr-professionals-conducting-employee-trainin.jpg",
    href: "/services/hr-management",
  },
  {
    title: "Legal and Regulatory Training Programs",
    description: "Comprehensive training programs on Gambian business law, compliance, and regulatory requirements.",
    image: "/professional-black-legal-experts-conducting-busine.jpg",
    href: "/services/legal-training",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive corporate and HR solutions tailored to your business needs
          </p>
        </div>

        {/* Featured Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {featuredServices.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-4">{service.description}</CardDescription>
                <Link href={service.href}>
                  <Button className="bg-[#8B1538] hover:bg-[#6B1028] text-white">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4" asChild>
            <a href="#contact">Let's Build a Stronger Business Together</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
