"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertTriangle,
  Clock,
  MousePointer,
  Shield,
  AlertCircle,
  CheckCircle2,
  Lock,
  Database,
  Cloud,
  Cpu,
} from "lucide-react"

export default function PhishingTips() {
  const basicTips = [
    {
      icon: <AlertTriangle className="h-10 w-10 text-yellow-400" />,
      title: "Check for Errors",
      description: "Spelling mistakes, grammatical errors, or weird links are common in phishing attempts.",
      color: "yellow",
    },
    {
      icon: <AlertCircle className="h-10 w-10 text-red-400" />,
      title: "Unexpected Requests",
      description: "Be suspicious of unexpected requests for personal information or account details.",
      color: "red",
    },
    {
      icon: <Clock className="h-10 w-10 text-orange-400" />,
      title: "Urgent Deadlines",
      description: "Phishing attempts often create false urgency with phrases like 'within 2 mins or else!'",
      color: "orange",
    },
    {
      icon: <MousePointer className="h-10 w-10 text-blue-400" />,
      title: "Hover Before Clicking",
      description: "Always hover over links to see the actual URL before clicking.",
      color: "blue",
    },
    {
      icon: <Shield className="h-10 w-10 text-green-400" />,
      title: "Verify Directly",
      description:
        "Contact companies directly through their official website or phone number, not through links in emails.",
      color: "green",
    },
    {
      icon: <CheckCircle2 className="h-10 w-10 text-purple-400" />,
      title: "Use 2FA",
      description: "Enable two-factor authentication on all your important accounts for an extra layer of security.",
      color: "purple",
    },
  ]

  const advancedTips = [
    {
      icon: <Lock className="h-10 w-10 text-blue-400" />,
      title: "Zero Trust Architecture",
      description: "Implement zero trust principles: never trust, always verify, regardless of network location.",
      color: "blue",
    },
    {
      icon: <Database className="h-10 w-10 text-green-400" />,
      title: "DMARC Implementation",
      description: "Deploy DMARC, SPF, and DKIM to prevent email spoofing and improve deliverability.",
      color: "green",
    },
    {
      icon: <Cloud className="h-10 w-10 text-purple-400" />,
      title: "Cloud Security Posture",
      description: "Regularly audit cloud configurations to prevent misconfigurations that attackers can exploit.",
      color: "purple",
    },
    {
      icon: <Cpu className="h-10 w-10 text-red-400" />,
      title: "AI-Powered Detection",
      description:
        "Leverage machine learning to identify sophisticated phishing attempts that bypass traditional filters.",
      color: "red",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="phishing-tips" className="phishing-section bg-gray-950">
      <motion.h2
        className="section-title text-glow-green"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        🔍 How To Spot a Phish
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {basicTips.map((tip, index) => (
          <motion.div key={index} variants={item}>
            <Card
              className={`bg-gray-900 hover:bg-gray-850 transition-all duration-300 h-full border-${tip.color}-500/30 hover:border-${tip.color}-500/60`}
            >
              <CardHeader className="pb-2 flex flex-row items-center space-x-4">
                <div className={`p-2 rounded-full bg-${tip.color}-900/20`}>{tip.icon}</div>
                <CardTitle className="text-xl">{tip.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{tip.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="mt-12 p-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-lg border border-purple-500/30 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h3 className="text-2xl font-bold mb-4 text-glow-purple flex items-center">
          <Shield className="mr-2 h-6 w-6" /> Satender's InfoSec Insights & Tips:
        </h3>
        <p className="text-lg mb-4">
          If it smells like fish and types like scam... it's probably phishing. Don't get hooked — report, delete,
          block.
        </p>
        <p className="text-md text-gray-300">
          Remember: Cybercriminals are constantly evolving their tactics. Stay vigilant and keep your security knowledge
          up-to-date.
        </p>
      </motion.div>

      <motion.h3
        className="text-2xl font-bold mt-16 mb-6 text-center text-glow-blue"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Advanced Technical Defenses
      </motion.h3>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {advancedTips.map((tip, index) => (
          <motion.div key={index} variants={item}>
            <Card
              className={`bg-gray-900 hover:bg-gray-850 transition-all duration-300 h-full border-${tip.color}-500/30 hover:border-${tip.color}-500/60`}
            >
              <CardHeader className="pb-2 flex flex-col items-center">
                <div className={`p-2 rounded-full bg-${tip.color}-900/20 mb-2`}>{tip.icon}</div>
                <CardTitle className="text-lg text-center">{tip.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm text-center">{tip.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
