import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, FileText, Shield, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function TaxLicensingPage() {
  const services = [
    {
      icon: Calculator,
      title: "Tax Registration & Filing",
      description:
        "Complete tax registration services and ongoing filing support for all business tax obligations in The Gambia.",
      features: ["GRA registration", "PAYE management", "VAT compliance", "Annual tax returns"],
    },
    {
      icon: FileText,
      title: "Business License Applications",
      description:
        "Navigate the complex business licensing process with our expert guidance and comprehensive support.",
      features: ["License applications", "Renewal services", "Compliance monitoring", "Documentation support"],
    },
    {
      icon: Shield,
      title: "Compliance Management",
      description:
        "Ongoing compliance monitoring to ensure your business meets all regulatory requirements and deadlines.",
      features: ["Regulatory monitoring", "Deadline tracking", "Compliance audits", "Risk assessment"],
    },
    {
      icon: CheckCircle,
      title: "Tax Advisory Services",
      description:
        "Strategic tax planning and advisory services to optimize your business tax position and minimize liabilities.",
      features: ["Tax planning", "Advisory services", "Optimization strategies", "Legal compliance"],
    },
  ]

  const benefits = [
    "Expert knowledge of Gambian tax law",
    "Timely filing and compliance",
    "Cost-effective tax strategies",
    "Reduced compliance risks",
    "Professional documentation",
    "Ongoing support and guidance",
  ]

  const processSteps = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "We assess your business needs and tax obligations",
    },
    {
      step: "2",
      title: "Registration & Setup",
      description: "Complete all necessary registrations and documentation",
    },
    {
      step: "3",
      title: "Ongoing Management",
      description: "Regular filing, compliance monitoring, and advisory support",
    },
  ]

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-20 pb-20 bg-black">
        <div className="absolute inset-0 bg-black/70"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('/professional-black-tax-consultant-working-with-cl.jpg')`,
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Tax & Business <span className="text-[#8A212B]">Licensing Services</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Comprehensive tax management and business licensing solutions to keep your company compliant and
                operational in The Gambia with expert guidance every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 text-lg">
                  <Link href="/#contact">Start Your Application</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent"
                >
                  <Link href="/#contact">Get Tax Consultation</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">Tax & Licensing Expertise</h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>GRA certified tax agents</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>100% compliance success rate</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Fast license processing</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Ongoing compliance support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Tax & Licensing Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From initial registration to ongoing compliance, we provide complete tax and licensing solutions tailored
              to your business needs in The Gambia.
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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, efficient, and transparent process to get your business tax and licensing requirements sorted.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#8A212B] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Our Tax & Licensing Services?</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our comprehensive approach ensures your business stays compliant while optimizing your tax position and
                streamlining your licensing requirements.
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
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/professional-black-tax-consultant-working-with-cl.jpg"
                alt="Professional Tax Consultant"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Tax & Licensing Experts</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our certified professionals who ensure your business stays compliant and optimized.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Image
              src="/team-photo-2.jpg"
              alt="Corporate Services Ltd Tax Team"
              width={1000}
              height={600}
              className="rounded-2xl shadow-2xl mx-auto"
            />
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Our certified tax professionals and licensing experts bring extensive knowledge of Gambian tax law and
                regulatory requirements, ensuring your business operates with full compliance and optimal tax
                efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8A212B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Streamline Your Tax & Licensing?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Contact us today for expert tax and licensing services that keep your business compliant and optimized.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-white text-[#8A212B] hover:bg-gray-100 px-8 py-4 text-lg">
              <Link href="/#contact">Get Free Tax Consultation</Link>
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
