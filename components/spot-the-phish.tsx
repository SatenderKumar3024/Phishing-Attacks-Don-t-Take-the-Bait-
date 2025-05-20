"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { CheckCircle2, XCircle, RefreshCw, Trophy } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function SpotThePhish() {
  const { toast } = useToast()
  const [gameStarted, setGameStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [gameComplete, setGameComplete] = useState(false)

  const questions = [
    {
      title: "Which email is a phishing attempt?",
      options: [
        {
          sender: "Amazon Customer Service <help@amazon.com>",
          subject: "Your Recent Amazon Order #102-8654321",
          preview:
            "Thank you for your recent order #102-8654321. Your package will arrive on Tuesday. If you have any questions, please visit amazon.com/help",
          isPhishing: false,
          explanation:
            "This is legitimate. It uses the correct domain, provides specific order details, and doesn't ask for urgent action or sensitive information.",
        },
        {
          sender: "Amazon Services <security@amazon-account-verify.com>",
          subject: "URGENT: Problem with your Amazon account",
          preview:
            "We've detected suspicious activity on your account. Click here immediately to verify your account: amaz0n-secure-verify.com",
          isPhishing: true,
          explanation:
            "This is phishing. Red flags include: urgent language, suspicious domain (not amazon.com), and requesting immediate action via a suspicious link.",
        },
        {
          sender: "Amazon Delivery <delivery-updates@amazon.com>",
          subject: "Delivery Update: Your package is on its way",
          preview:
            "Your package with order number #102-7654321 has shipped and will arrive on May 21. Track your package at amazon.com/track",
          isPhishing: false,
          explanation:
            "This is legitimate. It uses the correct domain, provides specific tracking information, and directs to the official Amazon website.",
        },
      ],
      mitreTechnique: "T1566.002: Spearphishing Link",
    },
    {
      title: "Which text message is legitimate?",
      options: [
        {
          sender: "BANKOFAMERICA",
          subject: "Security Alert",
          preview:
            "Your account has been locked due to suspicious activity. Restore access: b0a-secure-login.com/verify",
          isPhishing: true,
          explanation:
            "This is phishing. The URL is suspicious (b0a-secure-login.com instead of bankofamerica.com) and it creates urgency to trick you into clicking.",
        },
        {
          sender: "Bank of America",
          subject: "Transaction Alert",
          preview:
            "A charge of $156.78 was made to your card ending in 4321. If this wasn't you, please call the number on the back of your card.",
          isPhishing: false,
          explanation:
            "This is legitimate. It provides specific transaction details, doesn't include suspicious links, and directs you to call the official number on your card.",
        },
        {
          sender: "BankAlert",
          subject: "Urgent: Account Verification",
          preview: "Your account will be suspended. Verify now: bit.ly/ba-verify",
          isPhishing: true,
          explanation:
            "This is phishing. It uses a shortened URL to hide the actual destination, creates urgency with a threat, and the sender name is generic.",
        },
      ],
      mitreTechnique: "T1566.003: Spearphishing via Service",
    },
    {
      title: "Which social media message is a scam?",
      options: [
        {
          sender: "Facebook Friend",
          subject: "Hey!",
          preview: "Hey! How have you been? I haven't talked to you in a while. We should catch up sometime!",
          isPhishing: false,
          explanation:
            "This is likely legitimate. It's a casual greeting with no suspicious links, requests for information, or urgent actions.",
        },
        {
          sender: "Instagram Support",
          subject: "Account Verification",
          preview:
            "Your account has been reported. Verify your identity within 24 hours or your account will be permanently deleted: instagram-verify.co",
          isPhishing: true,
          explanation:
            "This is phishing. It creates urgency with a threat, uses a suspicious domain (instagram-verify.co instead of instagram.com), and tries to scare you into taking immediate action.",
        },
        {
          sender: "LinkedIn Connection",
          subject: "Job Opportunity",
          preview:
            "Hi, I saw your profile and think you'd be a great fit for a position at my company. Would you be interested in learning more?",
          isPhishing: false,
          explanation:
            "This is likely legitimate. It doesn't contain suspicious links, doesn't request sensitive information, and is a common type of networking message on LinkedIn.",
        },
      ],
      mitreTechnique: "T1534: Internal Spearphishing",
    },
    {
      title: "Which email attachment is most likely malicious?",
      options: [
        {
          sender: "HR Department <hr@yourcompany.com>",
          subject: "Updated Employee Handbook",
          preview: "Please find attached the updated employee handbook for 2025. [EmployeeHandbook_2025.pdf]",
          isPhishing: false,
          explanation:
            "This is likely legitimate. It comes from your company domain, the attachment is a PDF (lower risk than executable files), and it's a reasonable business communication.",
        },
        {
          sender: "IT Support <support@it-helpdesk-ticket.com>",
          subject: "URGENT: Your password will expire",
          preview:
            "Your password will expire in 24 hours. Run the attached file to update it now. [Password_Reset.exe]",
          isPhishing: true,
          explanation:
            "This is phishing. The domain is suspicious, it creates urgency, and the attachment is an executable file (.exe) which is extremely high risk and would never be sent by legitimate IT departments.",
        },
        {
          sender: "Finance <accounting@yourcompany.com>",
          subject: "Q2 Financial Report",
          preview: "Attached is the Q2 financial report for your review. [Q2_Financial_Report.xlsx]",
          isPhishing: false,
          explanation:
            "This is likely legitimate. It comes from your company domain, the attachment is an Excel file which is common for financial reports, and there's no urgency or suspicious requests.",
        },
      ],
      mitreTechnique: "T1566.001: Spearphishing Attachment",
    },
  ]

  const handleStartGame = () => {
    setGameStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setIsCorrect(null)
    setGameComplete(false)
  }

  const handleSelectAnswer = (index: number) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(index)
    const correct = questions[currentQuestion].options[index].isPhishing === true
    setIsCorrect(correct)

    if (correct) {
      setScore(score + 1)
      toast({
        title: "Correct!",
        description: "You successfully identified the phishing attempt!",
        variant: "default",
      })
    } else {
      toast({
        title: "Incorrect",
        description: "That wasn't a phishing attempt. Check the explanation to learn more.",
        variant: "destructive",
      })
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setIsCorrect(null)
    } else {
      setGameComplete(true)
    }
  }

  const handleRestart = () => {
    setGameStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setIsCorrect(null)
    setGameComplete(false)
  }

  return (
    <section id="spot-the-phish" className="phishing-section">
      <motion.h2
        className="section-title text-glow-red"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        🎮 Spot the Phish Game
      </motion.h2>

      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {!gameStarted ? (
          <Card className="bg-gray-900 border-red-500/30 border-glow-red">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Test Your Phishing Detection Skills</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="mb-6">
                Can you identify which messages are phishing attempts? Put your knowledge to the test!
              </p>
              <div className="flex justify-center">
                <Button size="lg" onClick={handleStartGame} className="bg-red-600 hover:bg-red-700">
                  Start Game
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <AnimatePresence mode="wait">
            {!gameComplete ? (
              <motion.div
                key="game"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-gray-900 border-red-500/30">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="bg-red-900/30 text-red-300">
                        Question {currentQuestion + 1} of {questions.length}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-900/30 text-blue-300">
                        {questions[currentQuestion].mitreTechnique}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mt-4">{questions[currentQuestion].title}</CardTitle>
                    <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2 mt-2" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {questions[currentQuestion].options.map((option, index) => (
                        <div
                          key={index}
                          className={`
                            p-4 rounded-lg cursor-pointer transition-all duration-300
                            ${selectedAnswer === null ? "bg-gray-800 hover:bg-gray-750" : ""}
                            ${selectedAnswer === index && isCorrect ? "bg-green-900/30 border border-green-500" : ""}
                            ${selectedAnswer === index && !isCorrect ? "bg-red-900/30 border border-red-500" : ""}
                            ${selectedAnswer !== null && selectedAnswer !== index && option.isPhishing ? "bg-green-900/30 border border-green-500" : ""}
                            ${selectedAnswer !== null && selectedAnswer !== index ? "opacity-70" : ""}
                          `}
                          onClick={() => handleSelectAnswer(index)}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold">{option.sender}</p>
                              <p className="text-sm text-gray-400">{option.subject}</p>
                            </div>
                            {selectedAnswer !== null && (
                              <div>
                                {option.isPhishing ? (
                                  <Badge className="bg-red-600">Phishing</Badge>
                                ) : (
                                  <Badge className="bg-green-600">Legitimate</Badge>
                                )}
                              </div>
                            )}
                          </div>
                          <p className="text-gray-300">{option.preview}</p>

                          {selectedAnswer === index && (
                            <div className="mt-2 flex items-center">
                              {isCorrect ? (
                                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500 mr-2" />
                              )}
                              <span className={isCorrect ? "text-green-400" : "text-red-400"}>
                                {isCorrect ? "Correct!" : "Incorrect!"}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {selectedAnswer !== null && (
                      <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                        <h4 className="font-bold mb-2">Explanation:</h4>
                        <p>{questions[currentQuestion].options[selectedAnswer].explanation}</p>
                        <div className="mt-3 pt-3 border-t border-blue-500/30">
                          <p className="text-sm text-blue-300">
                            <span className="font-semibold">MITRE ATT&CK:</span>{" "}
                            {questions[currentQuestion].mitreTechnique}
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    {selectedAnswer !== null && (
                      <Button onClick={handleNextQuestion}>
                        {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-gray-900 border-purple-500/30 border-glow-purple">
                  <CardHeader>
                    <CardTitle className="text-2xl text-center flex items-center justify-center">
                      <Trophy className="h-6 w-6 mr-2 text-yellow-400" />
                      Game Complete!
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <p className="text-xl mb-2">
                        Your Score: {score}/{questions.length}
                      </p>
                      <p className="text-gray-300">
                        {score === questions.length
                          ? "Perfect! You're a phishing detection expert!"
                          : score >= questions.length / 2
                            ? "Good job! You're getting better at spotting phishing attempts."
                            : "Keep practicing! Phishing can be tricky to spot."}
                      </p>
                    </div>

                    <div className="flex justify-center space-x-4">
                      <Button variant="outline" onClick={handleRestart} className="flex items-center">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Play Again
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  )
}
