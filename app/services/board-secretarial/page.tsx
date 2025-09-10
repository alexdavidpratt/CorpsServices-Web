import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, Calendar, Shield, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BoardSecretarialPage() {
  const services = [
    {
      icon: FileText,
      title: "Board Meeting Management",
      description:
        "Complete preparation and management of board meetings, including agenda setting, minute taking, and follow-up actions.",
      features: ["Meeting preparation", "Agenda development", "Minute recording", "Action tracking"],
    },
    {
      icon: Calendar,
      title: "Statutory Compliance",
      description:
        "Ensuring all statutory filings and regulatory requirements are met on time with full documentation.",
      features: ["Annual returns", "Regulatory filings", "Compliance monitoring", "Deadline management"],
    },
    {
      icon: Shield,
      title: "Corporate Governance",
      description: "Implementing best practices in corporate governance and regulatory compliance frameworks.",
      features: ["Policy development", "Risk management", "Governance frameworks", "Best practices"],
    },
    {
      icon: Users,
      title: "Director Support",
      description: "Comprehensive support for directors including training, advisory services, and ongoing guidance.",
      features: ["Director training", "Advisory services", "Legal guidance", "Ongoing support"],
    },
  ]

  const benefits = [
    "Ensure full regulatory compliance",
    "Professional meeting management",
    "Expert corporate governance advice",
    "Timely statutory filings",
    "Risk mitigation strategies",
    "Cost-effective solutions",
  ]

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 bg-black">
        <div className="absolute inset-0 bg-black/70"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('/professional-black-business-executives-in-modern-b.jpg')`,
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Corporate Board <span className="text-[#8A212B]">Secretarial Services</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Professional board secretarial services ensuring your company maintains the highest standards of
                corporate governance and regulatory compliance in The Gambia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 text-lg">
                  <Link href="/#contact">Get Started Today</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent"
                >
                  <Link href="/#contact">Get Free Consultation</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>13+ years of experience</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Expert knowledge of Gambian law</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>100% compliance record</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Dedicated professional team</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Board Secretarial Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From meeting management to statutory compliance, we provide end-to-end board secretarial services tailored
              to your company's needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-[#8A212B]/10 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-[#8A212B]" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-6 text-lg leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-[#8A212B]" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Benefits of Professional Board Secretarial Services
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our board secretarial services ensure your company operates with full compliance and professional
                governance standards, giving you peace of mind to focus on your core business.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B] flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 mt-8">
                <Link href="/#contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/professional-black-business-woman-corporate-secret.jpg"
                alt="Professional Corporate Secretary"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Photo Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our experienced team of corporate governance professionals dedicated to your success.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Image
              src="/team-photo-1.jpg"
              alt="Corporate Services Ltd Professional Team"
              width={1000}
              height={600}
              className="rounded-2xl shadow-2xl mx-auto"
            />
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Our experienced team of corporate secretaries and governance professionals brings over 13 years of
                combined expertise in Gambian corporate law, ensuring your company meets all regulatory requirements
                while maintaining the highest standards of corporate governance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#8A212B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Enhance Your Corporate Governance?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Contact us today for a free consultation and discover how our board secretarial services can benefit your
            company.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-white text-[#8A212B] hover:bg-gray-100 px-8 py-4 text-lg">
              <Link href="/#contact">Get Free Consultation</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#8A212B] px-8 py-4 text-lg bg-transparent"
            >
              <a href="tel:+2202004125">Call +220 2004125</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
