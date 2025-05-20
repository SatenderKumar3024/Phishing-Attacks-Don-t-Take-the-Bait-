"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export default function PhishingExamples() {
  const { toast } = useToast()
  const [activeExample, setActiveExample] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [typedText, setTypedText] = useState("")

  const examples = [
    {
      title: "Too Good To Be True",
      sender: "Unknown",
      message: "🔒URGENT!! Your Netflix account has been HACKED. Click 👉 [totally-not-a-trap.ru] to secure it NOW! 😱",
      response: "Wow, I didn't even know I had Netflix...",
      redFlags: ["Urgent action required", "Suspicious link", "Unknown sender", "Emotional manipulation"],
      mitreId: "T1566.001",
      mitreTactic: "Initial Access: Spearphishing Attachment",
    },
    {
      title: "Grandma Gets a Phish",
      sender: "Apple Support",
      message:
        "🧁You've won an iPhone 20 Pro Max Plus Deluxe Supercharged Infinity. Tap here to claim: [not.apple.com.ru]",
      response: "Finally! I can FaceTime the Queen! 👑",
      redFlags: ["Unrealistic offer", "Suspicious domain", "Impersonating a company", "Too good to be true"],
      mitreId: "T1566.002",
      mitreTactic: "Initial Access: Spearphishing Link",
    },
    {
      title: "The Bank 'Emergency'",
      sender: "YourBank Security",
      message:
        "⚠️ ALERT: Unusual activity detected on your account. Verify your identity now: [secure-yourbank.totallylegit.xyz]",
      response: "Oh no! I better check this right away!",
      redFlags: ["Creates urgency", "Asks for personal info", "Suspicious URL", "Vague about details"],
      mitreId: "T1566.003",
      mitreTactic: "Initial Access: Spearphishing via Service",
    },
    {
      title: "The CEO Request",
      sender: "CEO <ceo.name@company-urgent.co>",
      message:
        "I need you to purchase gift cards for our clients ASAP. This is urgent and confidential. Reply immediately with your personal phone number.",
      response: "This seems unusual, but it's from the CEO...",
      redFlags: [
        "Unusual request",
        "Creates urgency",
        "Asks for personal info",
        "Suspicious email domain",
        "Requests confidentiality",
      ],
      mitreId: "T1534",
      mitreTactic: "Social Engineering: Internal Spearphishing",
    },
    {
      title: "The Fake Invoice",
      sender: "Accounting <accounting@microsoftt.com>",
      message:
        "Please find attached the invoice #INV-2025-05-19 for your recent purchase. Payment is due within 24 hours to avoid late fees. [Download Invoice.xlsx]",
      response: "I don't remember making a purchase, but I should check the invoice...",
      redFlags: ["Unexpected invoice", "Suspicious attachment", "Typo in domain name", "Creates urgency with deadline"],
      mitreId: "T1566.001",
      mitreTactic: "Initial Access: Spearphishing Attachment",
    },
  ]

  useEffect(() => {
    if (isTyping) {
      if (typedText.length < examples[activeExample].message.length) {
        const timeout = setTimeout(() => {
          setTypedText(examples[activeExample].message.slice(0, typedText.length + 1))
        }, 30)
        return () => clearTimeout(timeout)
      } else {
        setIsTyping(false)
      }
    }
  }, [typedText, isTyping, activeExample, examples])

  useEffect(() => {
    setIsTyping(true)
    setTypedText("")
  }, [activeExample])

  const handleBadLinkClick = () => {
    toast({
      title: "Phishing Attempt Detected!",
      description:
        "You just clicked on a suspicious link. In a real scenario, this could lead to identity theft or malware.",
      variant: "destructive",
    })
  }

  return (
    <section id="phishing-examples" className="phishing-section">
      <motion.h2
        className="section-title text-glow-blue"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        🎭 The Bait in Action
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {examples.map((example, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
              activeExample === index
                ? "border-2 border-blue-500 border-glow-blue bg-gray-900"
                : "bg-gray-800 hover:bg-gray-850"
            }`}
            onClick={() => setActiveExample(index)}
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center">
                <span className="text-xl">{example.title}</span>
                {activeExample === index && <CheckCircle2 className="ml-2 h-5 w-5 text-green-500" />}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm mb-2">From: {example.sender}</p>
              <p className="text-gray-300 truncate">{example.message.substring(0, 50)}...</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeExample}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Card className="bg-gray-900 border-glow-blue mb-8">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>
                  Scene {activeExample + 1}: "{examples[activeExample].title}"
                </span>
                <Badge variant="outline" className="bg-blue-900/30 text-blue-300">
                  Phishing Example
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-400 text-sm">From: {examples[activeExample].sender}</p>
                    <Badge variant="outline" className="bg-blue-900/20 text-blue-300 text-xs">
                      {examples[activeExample].mitreId}: {examples[activeExample].mitreTactic}
                    </Badge>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <p>
                      {typedText}
                      {isTyping && <span className="animate-pulse">|</span>}
                    </p>
                  </div>

                  {!isTyping && (
                    <div className="mt-4 bg-gray-600 p-3 rounded-lg ml-auto mr-0 max-w-[80%]">
                      <p className="text-white">{examples[activeExample].response}</p>
                    </div>
                  )}
                </div>

                {!isTyping && (
                  <div>
                    <h4 className="text-red-400 flex items-center mb-2">
                      <AlertCircle className="h-5 w-5 mr-2" /> Red Flags to Spot:
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {examples[activeExample].redFlags.map((flag, i) => (
                        <li key={i} className="flex items-center">
                          <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 p-3 border border-red-500 rounded-lg bg-red-900/20">
                      <p className="text-sm">
                        <span className="font-bold">Dangerous Link:</span>{" "}
                        <button onClick={handleBadLinkClick} className="text-blue-400 underline hover:text-blue-300">
                          {examples[activeExample].message.match(/\[(.*?)\]/)?.[1] || "suspicious-link.com"}
                        </button>
                        <span className="ml-2 text-xs text-gray-400">(Safe to click in this demo)</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
