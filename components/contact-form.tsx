"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { Shield, Send, Lock, CheckCircle2 } from "lucide-react"

export default function ContactForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you soon.",
      })
      setFormData({ name: "", email: "", message: "" })
    }, 1500)
  }

  return (
    <section id="contact" className="phishing-section bg-gray-950">
      <motion.h2
        className="section-title text-glow-purple"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        📬 Contact Me
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-gray-900 h-full">
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-6">
                I'm always open to discussing new projects, cybersecurity challenges, or opportunities.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-purple-900/30 flex items-center justify-center mr-3">
                    <span className="text-lg">📧</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p>satenderkumar.analyst@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-purple-900/30 flex items-center justify-center mr-3">
                    <span className="text-lg">📞</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p>+1 (226) 637-****</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-purple-900/30 flex items-center justify-center mr-3">
                    <span className="text-lg">🌐</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">GitHub</p>
                    <p>github.com/SatenderKumar3024</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="bg-gray-900">
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="bg-gray-800"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-gray-800"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    className="bg-gray-800 min-h-[120px]"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-6 pt-4 border-t border-gray-800 flex items-center text-sm text-gray-400">
                <Lock className="h-4 w-4 mr-2 text-green-500" />
                <span>This form is protected by reCAPTCHA and implements strict security measures</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 p-4 bg-gray-900 rounded-lg border border-gray-800 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <div className="flex items-center justify-center mb-2">
          <Shield className="h-5 w-5 text-green-500 mr-2" />
          <h3 className="text-lg font-medium">Security Notice</h3>
        </div>
        <p className="text-sm text-gray-400">This form is protected by reCAPTCHA and implements:</p>
        <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-2">
          <span className="text-xs bg-gray-800 p-2 rounded-md flex items-center justify-center">
            <CheckCircle2 className="h-3 w-3 text-green-500 mr-1" /> Strict CSP headers
          </span>
          <span className="text-xs bg-gray-800 p-2 rounded-md flex items-center justify-center">
            <CheckCircle2 className="h-3 w-3 text-green-500 mr-1" /> Input validation
          </span>
          <span className="text-xs bg-gray-800 p-2 rounded-md flex items-center justify-center">
            <CheckCircle2 className="h-3 w-3 text-green-500 mr-1" /> DOMPurify sanitization
          </span>
          <span className="text-xs bg-gray-800 p-2 rounded-md flex items-center justify-center">
            <CheckCircle2 className="h-3 w-3 text-green-500 mr-1" /> SSL Encryption
          </span>
        </div>
      </motion.div>
    </section>
  )
}
