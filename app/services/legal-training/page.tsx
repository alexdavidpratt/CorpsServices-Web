import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  CheckCircle,
  ArrowRight,
  Clock,
  Briefcase as Certificate,
} from "lucide-react"
import Image from "next/image"

export default function LegalTrainingPage() {
  const programs = [
    {
      icon: BookOpen,
      title: "Companies Act Training",
      description:
        "Comprehensive training on The Gambia's Companies Act, corporate legal requirements, and governance best practices.",
      features: [
        "Corporate law fundamentals",
        "Compliance requirements",
        "Governance frameworks",
        "Legal documentation",
      ],
    },
    {
      icon: Users,
      title: "Labour Law Workshops",
      description:
        "In-depth workshops on employment law, worker rights, HR compliance, and labour relations in The Gambia.",
      features: ["Employment contracts", "Worker rights", "Disciplinary procedures", "Dispute resolution"],
    },
    {
      icon: Award,
      title: "Regulatory Compliance",
      description:
        "Industry-specific regulatory training programs tailored to your business sector and compliance needs.",
      features: ["Industry regulations", "Compliance frameworks", "Risk management", "Audit preparation"],
    },
    {
      icon: GraduationCap,
      title: "Professional Certification",
      description:
        "Certified training programs that enhance your team's professional qualifications and career development.",
      features: ["Professional certificates", "Continuing education", "Skills development", "Career advancement"],
    },
  ]

  const trainingTopics = [
    "The Gambia Companies Act 2013",
    "Labour Act and Employment Law",
    "Corporate Governance Best Practices",
    "Board Secretary Responsibilities",
    "Tax Law and Compliance",
    "Business Licensing Requirements",
    "Contract Law and Documentation",
    "Regulatory Risk Management",
  ]

  const benefits = [
    "Expert legal knowledge transfer",
    "Practical, hands-on training",
    "Industry-specific content",
    "Professional certification",
    "Ongoing support and resources",
    "Compliance confidence",
  ]

  const trainingFormats = [
    {
      title: "In-Person Workshops",
      description: "Interactive classroom sessions with expert facilitators",
      duration: "1-3 days",
    },
    {
      title: "Corporate Training",
      description: "Customized on-site training for your organization",
      duration: "Flexible",
    },
    {
      title: "Online Seminars",
      description: "Virtual training sessions with live interaction",
      duration: "2-4 hours",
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
            backgroundImage: `url('/professional-black-legal-experts-conducting-busine.jpg')`,
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Legal & Regulatory <span className="text-[#8A212B]">Training Programs</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Comprehensive training programs on Gambian business law, compliance, and regulatory requirements to keep
                your team informed, compliant, and professionally certified.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 text-lg">
                  <Link href="/#contact">Enroll Your Team</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent"
                >
                  <Link href="/#contact">View Schedule</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">Training Excellence</h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Expert legal facilitators</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Professional certification</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Practical, hands-on approach</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8A212B]" />
                    <span>Ongoing support resources</span>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Legal Training Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive legal and regulatory training designed to enhance your team's knowledge and ensure full
              compliance with Gambian business law.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-[#8B1538]/10 rounded-xl flex items-center justify-center mb-6">
                    <program.icon className="h-8 w-8 text-[#8B1538]" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-6 text-lg leading-relaxed">
                    {program.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {program.features.map((feature, idx) => (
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
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Flexible Training Formats</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from various training formats designed to meet your organization's specific needs and schedule.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainingFormats.map((format, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-[#8B1538]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-8 w-8 text-[#8B1538]" />
                  </div>
                  <CardTitle className="text-xl">{format.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">{format.description}</CardDescription>
                  <div className="text-sm text-[#8B1538] font-semibold">Duration: {format.duration}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Comprehensive Training Topics</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our training programs cover all essential aspects of Gambian business law and regulatory compliance,
                ensuring your team has the knowledge needed for success.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {trainingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8B1538] flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{topic}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 mt-8">
                <Link href="/#contact">
                  View Full Curriculum
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?key=legal-training"
                alt="Legal Training Session"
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Training Sessions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience our interactive training sessions led by expert legal professionals and industry specialists.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Image
              src="/team-photo-1.jpg"
              alt="Corporate Services Ltd Training Session"
              width={1000}
              height={600}
              className="rounded-2xl shadow-2xl mx-auto"
            />
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Our expert trainers deliver comprehensive legal and regulatory training programs designed to keep your
                business compliant and your team well-informed about current regulations, best practices, and emerging
                legal developments in The Gambia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Training Benefits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Invest in your team's professional development with training that delivers measurable results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="w-12 h-12 bg-[#8B1538]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Certificate className="h-6 w-6 text-[#8B1538]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#8B1538] to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Enhance Your Team's Legal Knowledge?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Contact us today to enroll your team in our comprehensive legal and regulatory training programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-white text-[#8A212B] hover:bg-gray-100 px-8 py-4 text-lg">
              <Link href="/#contact">Enroll Your Team</Link>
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
