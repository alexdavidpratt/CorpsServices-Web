import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"

const updates = [
  {
    title: "New GRA PAYE Filing Guidelines – Effective July 2025",
    date: "May 2, 2025",
    excerpt:
      "The Gambia Revenue Authority has released new guidelines for PAYE filing procedures. Our tax team breaks down what this means for employers and how to ensure full compliance.",
    image: "/professional-black-accountant-working-on-tax-docum.jpg",
    href: "/#contact",
  },
  {
    title: "Updated Company Registration Requirements",
    date: "April 15, 2025",
    excerpt:
      "New documentation requirements for company registration have been introduced. Learn about the additional forms and processes required for business incorporation.",
    image: "/professional-black-business-executives-in-corporat.jpg",
    href: "/#contact",
  },
  {
    title: "Labour Law Amendment Updates",
    date: "March 28, 2025",
    excerpt:
      "Recent amendments to The Gambia's Labour Act affect employee rights and employer obligations. Stay informed about these critical changes.",
    image: "/black-hr-professionals-conducting-employee-trainin.jpg",
    href: "/#contact",
  },
]

const upcomingEvents = [
  {
    title: "Corporate Compliance Training: Mastering Annual Returns & Board Minutes",
    date: "June 15, 2025",
    location: "Corporate Services Training Center, Fajara",
    description:
      "Join our expert facilitators for a one-day workshop on how to prepare and file annual returns, board minutes, and other statutory documents.",
    href: "/#contact",
  },
  {
    title: "Legal Update Seminar: Navigating Labour Law in 2025",
    date: "July 20, 2025",
    location: "Kairaba Beach Hotel, Serrekunda",
    description:
      "This seminar will unpack recent legal developments and provide actionable insights for HR managers, lawyers, and business owners.",
    href: "/#contact",
  },
  {
    title: "Tax Planning Workshop for SMEs",
    date: "August 10, 2025",
    location: "Corporate Services Training Center, Fajara",
    description:
      "Learn effective tax planning strategies specifically designed for small and medium enterprises in The Gambia.",
    href: "/#contact",
  },
]

const pastEvents = [
  {
    title: "Tax Compliance Workshop – March 2025",
    date: "March 15, 2025",
    participants: "45 participants",
    image: "/team-photo-1.jpg",
    description: "Comprehensive training on tax compliance requirements and best practices for businesses.",
  },
  {
    title: "Labour Act Training – January 2025",
    date: "January 22, 2025",
    participants: "38 participants",
    image: "/team-photo-2.jpg",
    description: "In-depth workshop covering The Gambia's Labour Act and its implications for employers.",
  },
  {
    title: "SME Business Startup Forum – December 2024",
    date: "December 8, 2024",
    participants: "62 participants",
    image: "/team-photo-3.jpg",
    description: "Forum focused on supporting small and medium enterprises with startup guidance and resources.",
  },
]

export default function UpdatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header component for navigation */}
      <Header />

      {/* Hero Section */}
      <section className="relative bg-[#8A212B] text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Updates & Events</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Stay informed with the latest developments in business regulations, compliance, HR practices, and corporate
            governance in The Gambia.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Latest Updates */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Updates</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {updates.map((update, index) => (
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
                    >
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-[#8A212B]">{event.title}</CardTitle>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>
                        <strong>Date:</strong> {event.date}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>
                        <strong>Location:</strong> {event.location}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">{event.description}</p>
                  <Link href={event.href}>
                    <Button className="bg-[#8A212B] hover:bg-[#6B1A22] text-white w-full">Register Now</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Past Events Gallery */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Past Events Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{event.title}</h3>
                  <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{event.participants}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-20 text-center bg-gray-100 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Don't miss out on our latest updates and upcoming events. Contact us to learn more about our training
            programs and services.
          </p>
          <Link href="/#contact">
            <Button className="bg-[#8A212B] hover:bg-[#6B1A22] text-white px-8 py-3 text-lg">Get in Touch</Button>
          </Link>
        </section>
      </div>
    </div>
  )
}
