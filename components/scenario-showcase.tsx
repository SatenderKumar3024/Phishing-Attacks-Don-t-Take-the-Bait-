"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { AlertCircle, AlertTriangle, DollarSign, Briefcase, Heart, GraduationCap, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ScenarioShowcase() {
  const { toast } = useToast()
  const [activeScenario, setActiveScenario] = useState(0)

  const scenarios = [
    {
      id: "bec",
      title: "CEO Fraud / Business Email Compromise",
      icon: <DollarSign className="h-6 w-6 text-green-400" />,
      preview: "Hey, it's your CEO — can you urgently wire $10,000 to this supplier in Nigeria? We'll talk later.",
      description:
        "Business Email Compromise (BEC) is a sophisticated scam targeting businesses that work with foreign suppliers or regularly perform wire transfers. Attackers impersonate executives or trusted vendors to trick employees into transferring funds.",
      mitreId: "T1534",
      mitreTactic: "Internal Spearphishing",
      redFlags: [
        "Urgent request for wire transfer",
        "Unusual recipient or amount",
        "Pressure for secrecy",
        "Slight variation in email domain",
        "Unavailability for verification",
      ],
      color: "green",
    },
    {
      id: "invoice",
      title: "Fake Invoice Scam",
      icon: <AlertCircle className="h-6 w-6 text-red-400" />,
      preview: "Your payment of $1,249.99 has been processed. If this was not you, click here to cancel.",
      description:
        "Fake invoice scams involve sending fraudulent invoices or payment notifications that appear to be from trusted companies like Amazon, PayPal, or eBay. They create urgency by claiming a large unauthorized charge has been made to your account.",
      mitreId: "T1566.001",
      mitreTactic: "Spearphishing Attachment",
      redFlags: [
        "Urgent action required",
        "Suspicious attachments",
        "Requests for payment information",
        "Generic greetings",
        "Pressure tactics",
      ],
      color: "red",
    },
    {
      id: "romance",
      title: "Romance Scam",
      icon: <Heart className="h-6 w-6 text-pink-400" />,
      preview: "Babe, I miss you 😢. Can you send money for a flight to meet you finally?",
      description:
        "Romance scams occur when a criminal adopts a fake online identity to gain a victim's affection and trust. The scammer then uses the illusion of a romantic relationship to manipulate and/or steal from the victim, often requesting money for emergencies, hospital bills, or travel expenses.",
      mitreId: "T1566.003",
      mitreTactic: "Spearphishing via Service",
      redFlags: [
        "Rapid emotional attachment",
        "Never able to video chat",
        "Requests for money or gifts",
        "Stories of hardship",
        "Plans to meet always fall through",
      ],
      color: "pink",
    },
    {
      id: "university",
      title: "University Phishing Email",
      icon: <GraduationCap className="h-6 w-6 text-blue-400" />,
      preview: "Your student portal has been suspended. Click here to reset your password immediately.",
      description:
        "University phishing attacks target students and faculty by impersonating university IT departments, administration, or educational platforms. These attacks often claim there's an urgent issue with the target's account, grades, financial aid, or email access.",
      mitreId: "T1566.002",
      mitreTactic: "Spearphishing Link",
      redFlags: [
        "Urgent account action required",
        "Suspicious links to login pages",
        "Threats of account suspension",
        "Requests for credentials",
        "Poor grammar or spelling",
      ],
      color: "blue",
    },
    {
      id: "job",
      title: "Job Offer Phishing",
      icon: <Briefcase className="h-6 w-6 text-purple-400" />,
      preview:
        "We reviewed your profile. You are pre-selected for a remote job paying $120/hr. Click here to fill your SSN.",
      description:
        "Job offer phishing scams target job seekers with too-good-to-be-true employment opportunities. These scams often promise high pay for minimal work, remote positions, and immediate hiring without interviews. The goal is to collect personal information or to set up fake payment schemes.",
      mitreId: "T1566.002",
      mitreTactic: "Spearphishing Link",
      redFlags: [
        "Unrealistic salary offers",
        "Job offers without interviews",
        "Requests for personal information",
        "Poor grammar and spelling",
        "Pressure to act quickly",
        "Requests for payment or banking details",
      ],
      color: "purple",
    },
  ]

  const handleDangerousAction = () => {
    toast({
      title: "Phishing Attempt Detected!",
      description: "This is exactly how real phishing attacks trick victims into taking dangerous actions.",
      variant: "destructive",
    })
  }

  return (
    <section id="advanced-scenarios" className="phishing-section bg-gray-950">
      <motion.h2
        className="section-title text-glow-purple"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Advanced Phishing Scenarios
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {scenarios.map((scenario, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
              activeScenario === index
                ? `border-2 border-${scenario.color}-500 border-glow-${scenario.color} bg-gray-900`
                : "bg-gray-800 hover:bg-gray-850"
            }`}
            onClick={() => setActiveScenario(index)}
          >
            <CardHeader className="pb-2 flex flex-row items-center space-x-2">
              <div className={`p-1 rounded-full bg-${scenario.color}-900/20`}>{scenario.icon}</div>
              <CardTitle className="text-sm md:text-base">{scenario.title}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeScenario}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <Card className={`bg-gray-900 border-${scenarios[activeScenario].color}-500/30 mb-8`}>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  {scenarios[activeScenario].icon}
                  <CardTitle className="ml-2">{scenarios[activeScenario].title}</CardTitle>
                </div>
                <Badge
                  variant="outline"
                  className={`bg-${scenarios[activeScenario].color}-900/30 text-${scenarios[activeScenario].color}-300`}
                >
                  {scenarios[activeScenario].mitreId}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div
                  className={`bg-${scenarios[activeScenario].color}-900/10 border border-${scenarios[activeScenario].color}-500/30 p-4 rounded-lg`}
                >
                  <p className="text-lg italic">"{scenarios[activeScenario].preview}"</p>
                </div>

                <div>
                  <p className="mb-4">{scenarios[activeScenario].description}</p>

                  <div className="mt-6">
                    <h4 className="text-red-400 flex items-center mb-2">
                      <AlertTriangle className="h-5 w-5 mr-2" /> Red Flags to Watch For:
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {scenarios[activeScenario].redFlags.map((flag, i) => (
                        <li key={i} className="flex items-center">
                          <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 p-4 bg-gray-800 rounded-lg">
                    <h4 className="font-medium mb-2">Simulation:</h4>
                    <div className="flex flex-col md:flex-row items-center justify-between">
                      <p className="mb-4 md:mb-0 md:mr-4">
                        {activeScenario === 0 && "Would you like to process this urgent wire transfer request?"}
                        {activeScenario === 1 && "Your account has been charged $1,249.99. Dispute this charge?"}
                        {activeScenario === 2 && "Send $500 for emergency travel expenses?"}
                        {activeScenario === 3 && "Your student account has been locked. Reset your password now?"}
                        {activeScenario === 4 && "Submit your personal details to apply for this high-paying job?"}
                      </p>
                      <Button
                        onClick={handleDangerousAction}
                        className={`bg-${scenarios[activeScenario].color}-600 hover:bg-${scenarios[activeScenario].color}-700`}
                      >
                        {activeScenario === 0 && "Process Wire Transfer"}
                        {activeScenario === 1 && "Dispute Charge"}
                        {activeScenario === 2 && "Send Money"}
                        {activeScenario === 3 && "Reset Password"}
                        {activeScenario === 4 && "Submit Details"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-gray-800 pt-4 flex justify-between">
              <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
                {scenarios[activeScenario].mitreTactic}
              </Badge>
              <Link href="/phishing-scenarios">
                <Button variant="outline" size="sm" className="flex items-center">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
