"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Linkedin, Calendar, Link2 } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="phishing-section">
      <motion.h2
        className="section-title text-glow-blue"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        👨‍💻 About Me
      </motion.h2>

      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-gray-900">
          <CardHeader>
            <CardTitle className="text-2xl">Satender Kumar</CardTitle>
            <p className="text-gray-400">Information Security Analyst</p>
          </CardHeader>
          <CardContent>
            <p className="mb-6">
              Information Security Analyst specializing in cloud security, SIEM, and threat detection. Passionate about
              educating others on cybersecurity best practices and phishing awareness.
            </p>

            <div className="mb-6">
              <h3 className="text-lg font-medium mb-3">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-blue-900/30 text-blue-300">
                  Cloud Security
                </Badge>
                <Badge variant="secondary" className="bg-purple-900/30 text-purple-300">
                  SIEM
                </Badge>
                <Badge variant="secondary" className="bg-green-900/30 text-green-300">
                  Threat Detection
                </Badge>
                <Badge variant="secondary" className="bg-red-900/30 text-red-300">
                  Phishing Prevention
                </Badge>
                <Badge variant="secondary" className="bg-yellow-900/30 text-yellow-300">
                  Security Awareness
                </Badge>
                <Badge variant="secondary" className="bg-indigo-900/30 text-indigo-300">
                  Incident Response
                </Badge>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-medium mb-3">Professional Profiles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center justify-start">
                  <Linkedin className="h-5 w-5 mr-2 text-blue-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 ml-auto text-gray-400" />
                </Button>

                <Button variant="outline" className="flex items-center justify-start">
                  <Github className="h-5 w-5 mr-2 text-gray-400" />
                  <span>GitHub</span>
                  <ExternalLink className="h-4 w-4 ml-auto text-gray-400" />
                </Button>

                <Button variant="outline" className="flex items-center justify-start">
                  <Link2 className="h-5 w-5 mr-2 text-green-400" />
                  <span>Linktree</span>
                  <ExternalLink className="h-4 w-4 ml-auto text-gray-400" />
                </Button>

                <Button variant="outline" className="flex items-center justify-start">
                  <Calendar className="h-5 w-5 mr-2 text-purple-400" />
                  <span>Calendly</span>
                  <ExternalLink className="h-4 w-4 ml-auto text-gray-400" />
                </Button>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg border border-blue-500/30">
              <h3 className="text-lg font-medium mb-2">Want to learn more about cybersecurity?</h3>
              <p className="text-gray-300 mb-4">
                I regularly share tips, resources, and insights about cybersecurity and phishing prevention. Connect
                with me on social media or reach out directly to discuss how I can help secure your organization.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">Schedule a Consultation</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
