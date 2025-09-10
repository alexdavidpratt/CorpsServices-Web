import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Lightbulb, Award } from "lucide-react"
import Image from "next/image"

const coreValues = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We operate with transparency and ethical standards",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description: "Your business needs are our top priority",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We deliver smart, tailored solutions",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest standards in all we do",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Your Trusted Partner in Corporate Success
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Image
              src="/team-photo-1.jpg"
              alt="Corporate Services Ltd Team"
              width={600}
              height={400}
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Since 2012, Corporate Services Ltd has been a cornerstone in The Gambia's business environment, offering
              high-quality corporate solutions and specialised training to businesses across industries. Our expertise
              spans industry, tax, banking, real estate, finance, and insurance, making us a go-to consultancy for
              organisations seeking sustainable growth and compliance.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We support companies at every stage—from incorporation and regulatory setup to daily board operations and
              staff development. Our services extend to company secretarial duties, tax compliance, payroll management,
              and legal training.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#8B1538]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-[#8B1538]" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
