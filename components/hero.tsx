"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export default function Hero() {
  const [isTyping, setIsTyping] = useState(true)
  const [text, setText] = useState("")
  const fullText = "🎣 Phishing Attacks: Don't Take the Bait!"

  useEffect(() => {
    if (isTyping) {
      if (text.length < fullText.length) {
        const timeout = setTimeout(() => {
          setText(fullText.slice(0, text.length + 1))
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        setIsTyping(false)
      }
    }
  }, [text, isTyping, fullText])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(67,56,202,0.15),transparent_70%)]"></div>

      {/* Header with Logo */}
      <div className="absolute top-0 left-0 w-full bg-gray-950 border-b border-gray-800 py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Image src="/images/logo.png" alt="Satender Kumar Logo" width={32} height={32} className="mr-2" />
            <span className="text-white font-semibold">Satender Kumar</span>
            <span className="ml-1 text-green-500">✓</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-400 mr-2">MITRE ATT&CK Aligned</span>
            <Badge variant="outline" className="bg-blue-900/20 text-blue-300">
              T1566: Phishing
            </Badge>
          </div>
        </div>
      </div>

      {/* Animated Hook */}
      <motion.div
        className="absolute top-20"
        initial={{ y: -100 }}
        animate={{ y: 100 }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      >
        <div className="relative">
          <div className="h-40 w-1 bg-gradient-to-b from-gray-700 to-gray-500"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-5xl">🎣</div>
        </div>
      </motion.div>

      <motion.h1
        className="text-4xl md:text-6xl font-bold text-center mb-6 text-glow-purple mt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {text}
        {isTyping && <span className="animate-pulse">|</span>}
      </motion.h1>

      <motion.div
        className="max-w-2xl text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <p className="text-xl mb-4">
          <span className="text-2xl">🍕</span> "Congrats! You've won a FREE Pizza for Life! Just enter your password,
          SSN, credit card, favorite pet's name, and... blood type." <span className="text-2xl">😅</span>
        </p>
        <p className="text-lg text-gray-300">Sound suspicious? It should!</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <Button
          size="lg"
          className="bg-purple-600 hover:bg-purple-700 border-glow-purple"
          onClick={() => {
            document.getElementById("phishing-examples")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          Learn How to Spot Phishing <ArrowDown className="ml-2 h-4 w-4" />
        </Button>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="animate-bounce">
          <ArrowDown className="h-8 w-8 text-purple-400" />
        </div>
      </motion.div>
    </section>
  )
}
