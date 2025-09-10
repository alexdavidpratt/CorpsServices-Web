import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/professional-black-business-executives-in-modern-c.jpg"
          alt="Professional business environment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Empowering Businesses <span className="text-[#8A212B]">in The Gambia</span> to Succeed
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          At Corporate Services Ltd, we specialize in delivering tailored corporate solutions and human resource
          services to businesses across The Gambia. Whether you're launching a startup, managing a growing enterprise,
          or navigating complex compliance landscapes, our experienced team is here to guide you every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-4 text-lg rounded-full"
            asChild
          >
            <a href="#services">
              Explore Our Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg rounded-full bg-transparent"
            asChild
          >
            <a href="#contact">Free Consultation</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
