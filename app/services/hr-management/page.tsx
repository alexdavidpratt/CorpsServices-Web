import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Target, BookOpen, TrendingUp, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HRManagementPage() {
  const services = [
    {
      icon: Users,
      title: "HR Strategy Development",
      description:
        "Comprehensive HR strategy development aligned with your business objectives and long-term growth plans.",
      features: ["Strategic planning", "Workforce analysis", "Organizational design", "Change management"],
    },
    {
      icon: Target,
      title: "Performance Management",
      description:
        "Implement effective performance management systems to enhance productivity and employee engagement.",
      features: ["Performance frameworks", "Goal setting", "Review processes", "Improvement plans"],
    },
    {
      icon: BookOpen,
      title: "Policy Development",
      description: "Create comprehensive employee handbooks and HR policies tailored to your organization's needs.",
      features: ["Employee handbooks", "HR policies", "Compliance procedures", "Code of conduct"],
    },
    {
      icon: TrendingUp,
      title: "Organizational Development",
      description: "Build systems and processes that support long-term organizational growth and operational success.",
      features: ["Organizational structure", "Process optimization", "Culture development", "Leadership training"],
    },
  ]

  const hrServices = [
    "Payroll Management & Processing",
    "Social Security Administration",
    "Employee Recruitment & Selection",
    "Training & Development Programs",
    "Labour Law Compliance",
    "HR Audit & Risk Assessment",
    "Employee Relations & Mediation",
    "Compensation & Benefits Design",
  ]

  const benefits = [
    "Improved employee productivity",
    "Enhanced compliance with labour laws",
    "Reduced HR administrative burden",
    "Better employee retention rates",
    "Streamlined HR processes",
    "Professional HR documentation",
  ]

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-20 pb-20 bg-black">
        <div className="absolute inset-0 bg-black/70"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('/black-hr-professionals-conducting-employee-trainin.jpg')`,
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                HR Management & <span className="text-[#8A212B]">Strategy</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Strategic human resource solutions to build, manage, and optimize your workforce effectively for
                sustainable business growth and organizational success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 text-lg">
                  <Link href="/#contact">Transform Your HR</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent"
                >
                  <Link href="/#contact">HR Assessment</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">HR Excellence</h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Certified HR professionals</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Labour law expertise</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Customized HR solutions</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Ongoing support & training</span>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Strategic HR Management Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive human resource solutions designed to optimize your workforce and drive organizational
              success through strategic HR management.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-[#8B1538]/10 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-[#8B1538]" />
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
                        <CheckCircle className="h-4 w-4 text-[#8B1538]" />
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Complete HR Service Portfolio</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From payroll processing to strategic workforce planning, we provide comprehensive HR services that cover
                every aspect of human resource management.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {hrServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8B1538] flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{service}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 mt-8">
                <Link href="/#contact">
                  Explore HR Solutions
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?key=hr-team"
                alt="HR Management Team"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Expert HR Professionals</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our certified HR professionals who bring years of experience in strategic human resource management.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Image
              src="/team-photo-2.jpg"
              alt="HR Professional with Corporate Services Ltd"
              width={1000}
              height={600}
              className="rounded-2xl shadow-2xl mx-auto"
            />
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Our certified HR professionals bring extensive experience in developing and implementing strategic HR
                solutions that drive business success, enhance employee engagement, and ensure full compliance with
                Gambian labour laws and regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Benefits of Professional HR Management</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your organization with strategic HR management that drives results and enhances workplace
              culture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-[#8B1538]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-[#8B1538]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#8B1538] to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your HR Operations?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Contact us today to discover how our strategic HR management services can optimize your workforce and drive
            business success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-white text-[#8A212B] hover:bg-gray-100 px-8 py-4 text-lg">
              <Link href="/#contact">Get HR Assessment</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#8A212B] px-8 py-4 text-lg bg-transparent"
            >
              <Link href="/#contact">Call +220 2004125</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
