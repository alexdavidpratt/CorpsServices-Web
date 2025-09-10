"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    contactName: "",
    companyName: "",
    email: "",
    phone: "",
    services: [] as string[],
    otherService: "",
    description: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const services = [
    "Company Registration / Incorporation",
    "Secretarial Services",
    "HR Services",
    "Payroll & Social Security",
    "Training Programs",
    "Other",
  ]

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s !== service),
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      const emailBody = `
New Contact Form Submission

Contact Name: ${formData.contactName}
Company Name: ${formData.companyName || "Not provided"}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Services Needed: ${formData.services.join(", ")}
${formData.services.includes("Other") && formData.otherService ? `Other Service: ${formData.otherService}` : ""}

Description:
${formData.description}
      `

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: "info@corpservices.ltd",
          subject: `New Contact Form Submission from ${formData.contactName}`,
          body: emailBody,
          formData,
        }),
      })

      if (response.ok) {
        setSubmitMessage("Thank you! Your message has been sent successfully. We'll get back to you soon.")
        setFormData({
          contactName: "",
          companyName: "",
          email: "",
          phone: "",
          services: [],
          otherService: "",
          description: "",
        })
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      setSubmitMessage("Sorry, there was an error sending your message. Please try again or contact us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contact Us</h2>
          <p className="text-xl text-gray-600 mb-8">Register for a free consultation today!</p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Whether you need assistance registering a company, improving HR operations, or navigating regulatory
            obligations for your business — Corporate Services Ltd is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-[#8A212B] mt-1" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-gray-600 text-sm">
                      136 Kairaba Avenue, Fajara Booster Station
                      <br />
                      Kanifing Municipality
                      <br />
                      P.O. Box 907, Banjul, The Gambia
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-[#8A212B]" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-600">+220 2004125</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-[#8A212B]" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">info@corpservices.ltd</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Contact Inquiry Form</CardTitle>
              </CardHeader>
              <CardContent>
                {submitMessage && (
                  <div
                    className={`mb-6 p-4 rounded-lg ${submitMessage.includes("Thank you") ? "bg-green-50 text-green-800 border border-green-200" : "bg-red-50 text-red-800 border border-red-200"}`}
                  >
                    {submitMessage}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name *</label>
                      <Input
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, contactName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                      <Input
                        value={formData.companyName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Services Needed (Tick Applicable)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {services.map((service) => (
                        <div key={service} className="flex items-center space-x-2">
                          <Checkbox
                            id={service}
                            checked={formData.services.includes(service)}
                            onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                          />
                          <label htmlFor={service} className="text-sm text-gray-700">
                            {service}
                          </label>
                        </div>
                      ))}
                    </div>
                    {formData.services.includes("Other") && (
                      <div className="mt-3">
                        <Input
                          placeholder="Please specify other service"
                          value={formData.otherService}
                          onChange={(e) => setFormData((prev) => ({ ...prev, otherService: e.target.value }))}
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Brief Description of Your Inquiry (required) *
                    </label>
                    <Textarea
                      required
                      rows={4}
                      placeholder="Let us know how we can assist you, include any specific questions or relevant data."
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Note: Your information is kept confidential and used only to respond to your inquiry.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#8A212B] hover:bg-[#6B1A22] text-white disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Request a Free Consultation Today"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
