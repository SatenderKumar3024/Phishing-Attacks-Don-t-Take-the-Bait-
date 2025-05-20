"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Mail, MessageSquare, Phone, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"

export default function PhishingChannels() {
  const { toast } = useToast()
  const [typingMessage, setTypingMessage] = useState("")
  const [showTyping, setShowTyping] = useState(false)

  const handlePhishingAction = () => {
    toast({
      title: "Phishing Alert!",
      description:
        "You've just interacted with a simulated phishing attempt. In a real scenario, this could compromise your security.",
      variant: "destructive",
    })
  }

  const startTypingAnimation = () => {
    setShowTyping(true)
    setTypingMessage("")

    const message =
      "Your package delivery failed. Click hxxp://tracking-update.co/redir to reschedule or pay $2.99 fee."
    let index = 0

    const typingInterval = setInterval(() => {
      if (index < message.length) {
        setTypingMessage((prev) => prev + message[index])
        index++
      } else {
        clearInterval(typingInterval)
        setTimeout(() => setShowTyping(false), 1000)
      }
    }, 50)

    return () => clearInterval(typingInterval)
  }

  return (
    <section id="phishing-channels" className="phishing-section">
      <motion.h2
        className="section-title text-glow-blue"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        📲 Phishing by Medium
      </motion.h2>

      <motion.p
        className="text-center max-w-3xl mx-auto mb-10 text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Phishing attacks aren't limited to emails. Attackers use multiple channels to target victims. Learn how to
        identify phishing attempts across different communication methods.
      </motion.p>

      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="email" className="flex items-center">
              <Mail className="h-4 w-4 mr-2" /> Email
            </TabsTrigger>
            <TabsTrigger value="sms" className="flex items-center">
              <MessageSquare className="h-4 w-4 mr-2" /> SMS
            </TabsTrigger>
            <TabsTrigger value="call" className="flex items-center">
              <Phone className="h-4 w-4 mr-2" /> Phone Call
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center">
              <Globe className="h-4 w-4 mr-2" /> Social Media
            </TabsTrigger>
          </TabsList>

          <TabsContent value="email" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">Email Phishing</CardTitle>
                  <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
                    T1566.001/002
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">Microsoft Security Team</p>
                      <p className="text-sm text-gray-400">security-alert@microsoft-secure.com</p>
                    </div>
                    <Badge className="bg-red-600">Suspicious</Badge>
                  </div>
                  <div className="border-b border-gray-700 mb-3 pb-2">
                    <p className="font-medium">Subject: URGENT: Your Microsoft account has been compromised</p>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <p className="mb-3">Dear User,</p>
                    <p className="mb-3">
                      We have detected unusual activity on your Microsoft account. Your account may have been
                      compromised.
                    </p>
                    <p className="mb-3">
                      Please click the link below to verify your identity and secure your account immediately:
                    </p>
                    <p className="mb-3">
                      <button onClick={handlePhishingAction} className="text-blue-400 underline hover:text-blue-300">
                        https://microsoft-secure-login.com/verify
                      </button>
                    </p>
                    <p className="mb-3">
                      If you don't verify your account within 24 hours, your account will be suspended.
                    </p>
                    <p className="mb-3">
                      Thank you,
                      <br />
                      Microsoft Security Team
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Red Flags:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Suspicious sender domain (not microsoft.com)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creates urgency with account suspension threat</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Suspicious link URL</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Generic greeting ("Dear User")</span>
                    </li>
                  </ul>

                  <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30 mt-4">
                    <h4 className="font-semibold mb-2">How to Verify:</h4>
                    <p>
                      Hover over links to see the actual URL before clicking. Never click suspicious links. Instead, go
                      directly to microsoft.com by typing it in your browser and check your account status there.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sms" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">SMS Phishing (Smishing)</CardTitle>
                  <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
                    T1566.003
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex flex-col h-[300px] justify-between">
                    <div className="flex flex-col space-y-4">
                      <div className="bg-gray-700 p-3 rounded-lg self-start max-w-[80%]">
                        <p className="text-sm">
                          FEDEX: Your package is waiting for delivery. Update delivery preferences:
                          hxxp://fedex-delivery.co/update
                        </p>
                      </div>

                      {!showTyping ? (
                        <div className="bg-gray-700 p-3 rounded-lg self-start max-w-[80%]">
                          <p className="text-sm">
                            {typingMessage ||
                              "Your package delivery failed. Click hxxp://tracking-update.co/redir to reschedule or pay $2.99 fee."}
                          </p>
                        </div>
                      ) : (
                        <div className="bg-gray-700 p-3 rounded-lg self-start max-w-[80%]">
                          <p className="text-sm">
                            {typingMessage}
                            <span className="animate-pulse">|</span>
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between mt-4">
                      <Button variant="outline" className="flex-1 mr-2" onClick={startTypingAnimation}>
                        Replay Animation
                      </Button>
                      <Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={handlePhishingAction}>
                        Click Link
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Red Flags:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Suspicious shortened or fake URLs</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Requests for payment or personal information</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creates urgency to act quickly</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Unexpected delivery notifications</span>
                    </li>
                  </ul>

                  <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30 mt-4">
                    <h4 className="font-semibold mb-2">How to Verify:</h4>
                    <p>
                      Never click links in unexpected SMS messages. Instead, go directly to the official website by
                      typing the URL in your browser, or use the company's official app to check delivery status.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="call" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">Voice Phishing (Vishing)</CardTitle>
                  <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
                    T1562.001
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-medium">Incoming Call</p>
                      <p className="text-sm text-gray-400">+1 (202) 555-0123</p>
                    </div>
                    <Badge className="bg-red-600">Suspicious</Badge>
                  </div>

                  <div className="bg-gray-700 p-4 rounded-lg mb-4">
                    <p className="italic mb-3">
                      "Hello, this is Agent Johnson from the IRS. We've found a serious issue with your tax return and
                      there's a warrant out for your arrest. To resolve this immediately, you need to pay the
                      outstanding balance using gift cards."
                    </p>

                    <div className="mt-4 p-3 border border-yellow-500 rounded-lg bg-yellow-900/20">
                      <p className="text-sm flex items-center">
                        <span className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></span>
                        The IRS will never:
                      </p>
                      <ul className="text-sm mt-2 space-y-1 pl-4">
                        <li>• Call to demand immediate payment</li>
                        <li>• Ask for gift cards or prepaid debit cards</li>
                        <li>• Threaten to bring in police or immigration officers</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Button className="bg-red-600 hover:bg-red-700" onClick={handlePhishingAction}>
                      Simulate Vishing Call
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Red Flags:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Threats of arrest or legal action</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Requests for gift cards or wire transfers</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creating urgency and fear</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Caller ID spoofing</span>
                    </li>
                  </ul>

                  <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30 mt-4">
                    <h4 className="font-semibold mb-2">How to Verify:</h4>
                    <p>
                      Hang up and call the organization directly using the official phone number from their website.
                      Government agencies like the IRS typically contact citizens by mail first, not by phone.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">Social Media Phishing</CardTitle>
                  <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
                    T1566.003
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center mr-3">
                        <span>👤</span>
                      </div>
                      <div>
                        <p className="font-medium">John Smith</p>
                        <p className="text-xs text-gray-400">Just now</p>
                      </div>
                    </div>
                    <Badge className="bg-red-600">Suspicious</Badge>
                  </div>

                  <div className="bg-gray-700 p-4 rounded-lg mb-4">
                    <p className="mb-3">OMG! Did you see who died? 😱 I can't believe it!</p>
                    <p className="mb-3">
                      <button onClick={handlePhishingAction} className="text-blue-400 underline hover:text-blue-300">
                        bit.ly/celebrity-news
                      </button>
                    </p>
                    <p>Click to see! You won't believe it!</p>
                  </div>

                  <div className="mt-4 p-3 border border-red-500 rounded-lg bg-red-900/20">
                    <p className="text-sm">
                      This is a classic clickbait phishing attempt. The message creates curiosity and emotional response
                      to trick you into clicking a suspicious shortened URL.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Red Flags:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Clickbait or sensational content</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Shortened URLs hiding destination</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Emotional manipulation</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Unexpected messages from contacts</span>
                    </li>
                  </ul>

                  <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30 mt-4">
                    <h4 className="font-semibold mb-2">How to Verify:</h4>
                    <p>
                      Verify news through legitimate news sources. Contact your friend through another channel to
                      confirm they actually sent the message. Never click shortened URLs from suspicious messages.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </section>
  )
}
