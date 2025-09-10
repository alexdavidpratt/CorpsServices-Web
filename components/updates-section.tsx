import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const updates = [
  {
    title: "New GRA PAYE Filing Guidelines – Effective July 2025",
    date: "May 2, 2025",
    excerpt:
      "The Gambia Revenue Authority has released new guidelines for PAYE filing procedures. Our tax team breaks down what this means for employers and how to ensure full compliance.",
    image: "/professional-black-accountant-working-on-tax-docum.jpg",
    href: "#contact",
  },
  {
    title: "Update on Corporate Tax Law Changes",
    date: "April 15, 2025",
    excerpt:
      "Important changes to corporate tax law have been announced. Learn how these changes affect your business and how to adapt.",
    image: "/corporate-tax-law-changes.jpg",
    href: "#contact",
  },
  {
    title: "New HR Policies for The Gambia",
    date: "March 30, 2025",
    excerpt:
      "The Gambia government has introduced new HR policies. Our HR experts explain the implications and provide guidance.",
    image: "/hr-policies.jpg",
    href: "#contact",
  },
]

const upcomingEvents = [
  {
    title: "Corporate Compliance Training: Mastering Annual Returns & Board Minutes",
    date: "Coming Soon",
    location: "Corporate Services Training Center, Fajara",
    description:
      "Join our expert facilitators for a one-day workshop on how to prepare and file annual returns, board minutes, and other statutory documents.",
    href: "#contact",
  },
  {
    title: "Legal Update Seminar: Navigating Labour Law in 2025",
    date: "TBA",
    location: "TBA",
    description:
      "This seminar will unpack recent legal developments and provide actionable insights for HR managers, lawyers, and business owners.",
    href: "#contact",
  },
]

const pastEvents = [
  {
    title: "Tax Compliance Workshop – March 2025",
    image: "/team-photo-1.jpg",
  },
  {
    title: "Labour Act Training – January 2025",
    image: "/team-photo-2.jpg",
  },
  {
    title: "SME Business Startup Forum – December 2024",
    image: "/team-photo-3.jpg",
  },
]

export function UpdatesSection() {
  return (
    <section id="updates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Updates & Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with our latest business insights and upcoming training events.
          </p>
        </div>

        {/* Latest Updates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {updates.slice(0, 2).map((update, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src={update.image || "/placeholder.svg"} alt={update.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  {update.date}
                </div>
                <CardTitle className="text-xl">{update.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{update.excerpt}</p>
                <Link href={update.href}>
                  <Button
                    variant="outline"
                    className="border-[#8A212B] text-[#8A212B] hover:bg-[#8A212B] hover:text-white bg-transparent"
                    asChild
                  >
                    <a>Read More</a>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/updates">
            <Button className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-3">View All Updates & Events</Button>
          </Link>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Upcoming Events</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-[#8A212B]">{event.title}</CardTitle>
                  <div className="text-sm text-gray-500">
                    <p>
                      <strong>Date:</strong> {event.date}
                    </p>
                    <p>
                      <strong>Location:</strong> {event.location}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <Link href={event.href}>
                    <Button className="bg-[#8A212B] hover:bg-[#6B1A22] text-white">Pre-Register Here</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Events Gallery */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Past Events Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                </div>
                <CardContent className="p-4">
                  <p className="font-medium text-gray-900">{event.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
