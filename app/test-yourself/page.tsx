"use client"

import { useState, useEffect } from "react"
import { Toaster } from "@/components/ui/toaster"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CheckCircle2, XCircle, Timer, Trophy, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import Footer from "@/components/footer"

export default function TestYourselfPage() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("quiz")

  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [quizComplete, setQuizComplete] = useState(false)

  // Speed challenge state
  const [speedChallengeStarted, setSpeedChallengeStarted] = useState(false)
  const [speedCurrentQuestion, setSpeedCurrentQuestion] = useState(0)
  const [speedScore, setSpeedScore] = useState(0)
  const [speedComplete, setSpeedComplete] = useState(false)
  const [timeLeft, setTimeLeft] = useState(10)
  const [timerActive, setTimerActive] = useState(false)

  // Memory game state
  const [memoryGameStarted, setMemoryGameStarted] = useState(false)
  const [memoryScore, setMemoryScore] = useState(0)
  const [memoryComplete, setMemoryComplete] = useState(false)
  const [memoryCurrentCard, setMemoryCurrentCard] = useState(0)
  const [memoryShowCard, setMemoryShowCard] = useState(true)

  const quizQuestions = [
    {
      question: "Which of the following is a sign of a phishing email?",
      options: [
        "Email is from a colleague you regularly work with",
        "Email contains your full name in the greeting",
        "Email has a sense of urgency and threatens negative consequences",
        "Email was received during normal business hours",
      ],
      correctAnswer: 2,
      explanation:
        "Phishing emails often create a false sense of urgency and threaten negative consequences to pressure you into taking immediate action without thinking critically.",
    },
    {
      question:
        "What should you do if you receive an email from your bank asking you to verify your account information?",
      options: [
        "Click the link in the email and enter your information",
        "Reply to the email with your account details",
        "Call the number provided in the email",
        "Contact your bank directly using the phone number on your card or the official website",
      ],
      correctAnswer: 3,
      explanation:
        "Never click links or call numbers in suspicious emails. Always contact your bank directly using official contact information you know to be legitimate.",
    },
    {
      question: "Which of these URLs is most likely to be legitimate?",
      options: [
        "amazon-account-verify.com",
        "amazon.com-secure.site",
        "amazon.com/account/security",
        "amaz0n.com/verify",
      ],
      correctAnswer: 2,
      explanation:
        "The legitimate URL has the correct domain (amazon.com) followed by subdirectories. The others use variations, misspellings, or additional domains that appear similar but are not the official website.",
    },
    {
      question:
        "Your CEO sends you an urgent email requesting you to purchase gift cards for clients. What should you do?",
      options: [
        "Purchase the gift cards immediately as requested",
        "Verify the request by calling or speaking to your CEO directly",
        "Ask for more details via email before proceeding",
        "Forward the email to other colleagues to see if they received similar requests",
      ],
      correctAnswer: 1,
      explanation:
        "This is a common Business Email Compromise (BEC) scam. Always verify unusual requests, especially those involving money or gift cards, through a different communication channel.",
    },
    {
      question: "Which of these attachments is MOST likely to contain malware?",
      options: ["quarterly-report.pdf", "company-photo.jpg", "invoice.docx", "system-update.exe"],
      correctAnswer: 3,
      explanation:
        "Executable (.exe) files are high-risk as they can run code directly on your computer. Legitimate organizations rarely send executable files via email.",
    },
  ]

  const speedChallengeQuestions = [
    {
      message: "Your Netflix account has been locked. Click here to restore access: netflix-account-verify.com",
      isPhishing: true,
    },
    {
      message: "Your Amazon order #302-5839274 has shipped and will arrive on Tuesday. Track at amazon.com/orders",
      isPhishing: false,
    },
    {
      message: "URGENT: Your account has been compromised. Change your password now: bit.ly/3xR92s",
      isPhishing: true,
    },
    {
      message: "This is IT support. We need your password to fix your email account.",
      isPhishing: true,
    },
    {
      message: "Your meeting with Marketing has been rescheduled to 3:00 PM today in Conference Room B.",
      isPhishing: false,
    },
    {
      message: "Congratulations! You've won an iPhone 13. Claim now: prize-winner.co/claim",
      isPhishing: true,
    },
    {
      message: "Your credit card payment of $253.78 is due on May 25. Log in to your account at chase.com to pay.",
      isPhishing: false,
    },
    {
      message: "Your Microsoft 365 subscription will expire tomorrow. Renew here: microsoft-renewal.net",
      isPhishing: true,
    },
  ]

  const memoryCards = [
    {
      subject: "Urgent: Your account will be suspended",
      isPhishing: true,
      clue: "Creates false urgency",
    },
    {
      subject: "Your recent Amazon order #A123-5678",
      isPhishing: false,
      clue: "Specific order number, no urgent action required",
    },
    {
      subject: "You've won a free iPhone!",
      isPhishing: true,
      clue: "Too good to be true offer",
    },
    {
      subject: "Meeting agenda for tomorrow",
      isPhishing: false,
      clue: "Normal business communication",
    },
    {
      subject: "Your password expires in 24 hours",
      isPhishing: true,
      clue: "Creates urgency about security credentials",
    },
    {
      subject: "Invoice #INV-2023-05-19",
      isPhishing: false,
      clue: "Specific invoice number, expected business communication",
    },
    {
      subject: "Unusual sign-in activity detected",
      isPhishing: true,
      clue: "Creates security concern to prompt action",
    },
    {
      subject: "Your flight itinerary for May 25",
      isPhishing: false,
      clue: "Specific travel information, expected if you booked a flight",
    },
  ]

  // Timer effect for speed challenge
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null

    if (timerActive && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
    } else if (timerActive && timeLeft === 0) {
      handleSpeedTimeout()
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [timerActive, timeLeft])

  // Quiz handlers
  const handleStartQuiz = () => {
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setQuizComplete(false)
  }

  const handleSelectAnswer = (index: number) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(index)
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1)
      toast({
        title: "Correct!",
        description: quizQuestions[currentQuestion].explanation,
        variant: "default",
      })
    } else {
      toast({
        title: "Incorrect",
        description: quizQuestions[currentQuestion].explanation,
        variant: "destructive",
      })
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestartQuiz = () => {
    setQuizStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setQuizComplete(false)
  }

  // Speed challenge handlers
  const handleStartSpeedChallenge = () => {
    setSpeedChallengeStarted(true)
    setSpeedCurrentQuestion(0)
    setSpeedScore(0)
    setSpeedComplete(false)
    setTimeLeft(10)
    setTimerActive(true)
  }

  const handleSpeedAnswer = (isPhishing: boolean) => {
    const correct = speedChallengeQuestions[speedCurrentQuestion].isPhishing === isPhishing

    if (correct) {
      setSpeedScore(speedScore + 1)
      toast({
        title: "Correct!",
        description: "Good job spotting that one!",
        variant: "default",
      })
    } else {
      toast({
        title: "Incorrect",
        description: "That was " + (isPhishing ? "legitimate" : "a phishing attempt") + "!",
        variant: "destructive",
      })
    }

    if (speedCurrentQuestion < speedChallengeQuestions.length - 1) {
      setSpeedCurrentQuestion(speedCurrentQuestion + 1)
      setTimeLeft(10)
    } else {
      setSpeedComplete(true)
      setTimerActive(false)
    }
  }

  const handleSpeedTimeout = () => {
    toast({
      title: "Time's up!",
      description: "You need to decide faster. In real phishing situations, taking too long can also be risky.",
      variant: "destructive",
    })

    if (speedCurrentQuestion < speedChallengeQuestions.length - 1) {
      setSpeedCurrentQuestion(speedCurrentQuestion + 1)
      setTimeLeft(10)
    } else {
      setSpeedComplete(true)
      setTimerActive(false)
    }
  }

  const handleRestartSpeedChallenge = () => {
    setSpeedChallengeStarted(false)
    setSpeedCurrentQuestion(0)
    setSpeedScore(0)
    setSpeedComplete(false)
    setTimeLeft(10)
    setTimerActive(false)
  }

  // Memory game handlers
  const handleStartMemoryGame = () => {
    setMemoryGameStarted(true)
    setMemoryScore(0)
    setMemoryComplete(false)
    setMemoryCurrentCard(0)
    setMemoryShowCard(true)

    // Show card for 3 seconds then hide
    setTimeout(() => {
      setMemoryShowCard(false)
    }, 3000)
  }

  const handleMemoryAnswer = (isPhishing: boolean) => {
    const correct = memoryCards[memoryCurrentCard].isPhishing === isPhishing

    if (correct) {
      setMemoryScore(memoryScore + 1)
      toast({
        title: "Correct!",
        description: memoryCards[memoryCurrentCard].clue,
        variant: "default",
      })
    } else {
      toast({
        title: "Incorrect",
        description: "The clue was: " + memoryCards[memoryCurrentCard].clue,
        variant: "destructive",
      })
    }

    if (memoryCurrentCard < memoryCards.length - 1) {
      setMemoryCurrentCard(memoryCurrentCard + 1)
      setMemoryShowCard(true)

      // Show next card for 3 seconds then hide
      setTimeout(() => {
        setMemoryShowCard(false)
      }, 3000)
    } else {
      setMemoryComplete(true)
    }
  }

  const handleRestartMemoryGame = () => {
    setMemoryGameStarted(false)
    setMemoryScore(0)
    setMemoryComplete(false)
    setMemoryCurrentCard(0)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <Toaster />
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Test Your Phishing Detection Skills</h1>
        </div>

        <p className="text-gray-300 max-w-3xl mb-8">
          Challenge yourself with these interactive games and quizzes to improve your ability to spot phishing attempts.
          The more you practice, the better you'll become at identifying threats.
        </p>

        <Tabs defaultValue="quiz" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="quiz">Phishing Quiz</TabsTrigger>
            <TabsTrigger value="speed">Speed Challenge</TabsTrigger>
            <TabsTrigger value="memory">Memory Game</TabsTrigger>
          </TabsList>

          <TabsContent value="quiz" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle>Phishing Knowledge Quiz</CardTitle>
                <CardDescription>Test your knowledge about phishing attacks and how to prevent them.</CardDescription>
              </CardHeader>
              <CardContent>
                {!quizStarted ? (
                  <div className="text-center py-8">
                    <p className="mb-6">
                      This quiz contains {quizQuestions.length} questions about phishing awareness and prevention.
                    </p>
                    <Button size="lg" onClick={handleStartQuiz} className="bg-purple-600 hover:bg-purple-700">
                      Start Quiz
                    </Button>
                  </div>
                ) : !quizComplete ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="bg-purple-900/30 text-purple-300">
                        Question {currentQuestion + 1} of {quizQuestions.length}
                      </Badge>
                      <Badge variant="outline" className="bg-green-900/30 text-green-300">
                        Score: {score}/{quizQuestions.length}
                      </Badge>
                    </div>

                    <Progress value={((currentQuestion + 1) / quizQuestions.length) * 100} className="h-2 mt-2" />

                    <div className="p-4 bg-gray-800 rounded-lg">
                      <h3 className="text-xl font-medium mb-4">{quizQuestions[currentQuestion].question}</h3>

                      <div className="space-y-3">
                        {quizQuestions[currentQuestion].options.map((option, index) => (
                          <div
                            key={index}
                            className={`
                              p-4 rounded-lg cursor-pointer transition-all duration-300
                              ${selectedAnswer === null ? "bg-gray-700 hover:bg-gray-600" : ""}
                              ${selectedAnswer === index && index === quizQuestions[currentQuestion].correctAnswer ? "bg-green-900/30 border border-green-500" : ""}
                              ${selectedAnswer === index && index !== quizQuestions[currentQuestion].correctAnswer ? "bg-red-900/30 border border-red-500" : ""}
                              ${selectedAnswer !== null && index === quizQuestions[currentQuestion].correctAnswer ? "bg-green-900/30 border border-green-500" : ""}
                              ${selectedAnswer !== null && index !== selectedAnswer && index !== quizQuestions[currentQuestion].correctAnswer ? "opacity-70" : ""}
                            `}
                            onClick={() => handleSelectAnswer(index)}
                          >
                            <div className="flex items-center">
                              <div className="w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center mr-3">
                                {String.fromCharCode(65 + index)}
                              </div>
                              <span>{option}</span>
                              {selectedAnswer === index && index === quizQuestions[currentQuestion].correctAnswer && (
                                <CheckCircle2 className="ml-auto h-5 w-5 text-green-500" />
                              )}
                              {selectedAnswer === index && index !== quizQuestions[currentQuestion].correctAnswer && (
                                <XCircle className="ml-auto h-5 w-5 text-red-500" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedAnswer !== null && (
                      <div className="flex justify-end">
                        <Button onClick={handleNextQuestion}>
                          {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="mb-6">
                      <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
                      <p className="text-xl mb-2">
                        Your Score: {score}/{quizQuestions.length}
                      </p>
                      <p className="text-gray-300">
                        {score === quizQuestions.length
                          ? "Perfect! You're a phishing detection expert!"
                          : score >= quizQuestions.length / 2
                            ? "Good job! You're getting better at spotting phishing attempts."
                            : "Keep practicing! Phishing can be tricky to spot."}
                      </p>
                    </div>
                    <Button variant="outline" onClick={handleRestartQuiz} className="flex items-center">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Take Quiz Again
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="speed" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle>Speed Challenge</CardTitle>
                <CardDescription>
                  You have 10 seconds to decide if each message is phishing or legitimate.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!speedChallengeStarted ? (
                  <div className="text-center py-8">
                    <p className="mb-6">
                      This challenge tests your ability to quickly identify phishing attempts. You'll have 10 seconds to
                      make each decision.
                    </p>
                    <Button size="lg" onClick={handleStartSpeedChallenge} className="bg-red-600 hover:bg-red-700">
                      Start Challenge
                    </Button>
                  </div>
                ) : !speedComplete ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="bg-red-900/30 text-red-300">
                        Message {speedCurrentQuestion + 1} of {speedChallengeQuestions.length}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-900/30 text-blue-300 flex items-center">
                        <Timer className="h-4 w-4 mr-1" /> {timeLeft}s
                      </Badge>
                    </div>

                    <Progress
                      value={(timeLeft / 10) * 100}
                      className="h-2 mt-2"
                      indicatorClassName={
                        timeLeft <= 3 ? "bg-red-600" : timeLeft <= 6 ? "bg-yellow-600" : "bg-green-600"
                      }
                    />

                    <div className="p-6 bg-gray-800 rounded-lg mb-6">
                      <p className="text-xl mb-6">{speedChallengeQuestions[speedCurrentQuestion].message}</p>
                    </div>

                    <div className="flex justify-center space-x-4">
                      <Button
                        className="bg-green-600 hover:bg-green-700 flex-1 py-8"
                        onClick={() => handleSpeedAnswer(false)}
                      >
                        Legitimate
                      </Button>
                      <Button
                        className="bg-red-600 hover:bg-red-700 flex-1 py-8"
                        onClick={() => handleSpeedAnswer(true)}
                      >
                        Phishing
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="mb-6">
                      <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Challenge Complete!</h3>
                      <p className="text-xl mb-2">
                        Your Score: {speedScore}/{speedChallengeQuestions.length}
                      </p>
                      <p className="text-gray-300">
                        {speedScore === speedChallengeQuestions.length
                          ? "Perfect! You have excellent quick decision-making skills!"
                          : speedScore >= speedChallengeQuestions.length / 2
                            ? "Good job! Your quick detection skills are improving."
                            : "Keep practicing! Quick identification is a valuable skill."}
                      </p>
                    </div>
                    <Button variant="outline" onClick={handleRestartSpeedChallenge} className="flex items-center">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Try Again
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="memory" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle>Phishing Memory Game</CardTitle>
                <CardDescription>
                  Remember the email subject and decide if it's phishing after it disappears.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!memoryGameStarted ? (
                  <div className="text-center py-8">
                    <p className="mb-6">
                      This game tests your memory and phishing detection skills. You'll see an email subject for 3
                      seconds, then it will disappear and you need to decide if it was phishing.
                    </p>
                    <Button size="lg" onClick={handleStartMemoryGame} className="bg-blue-600 hover:bg-blue-700">
                      Start Memory Game
                    </Button>
                  </div>
                ) : !memoryComplete ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="bg-blue-900/30 text-blue-300">
                        Card {memoryCurrentCard + 1} of {memoryCards.length}
                      </Badge>
                      <Badge variant="outline" className="bg-green-900/30 text-green-300">
                        Score: {memoryScore}/{memoryCards.length}
                      </Badge>
                    </div>

                    <Progress value={((memoryCurrentCard + 1) / memoryCards.length) * 100} className="h-2 mt-2" />

                    <div className="p-6 bg-gray-800 rounded-lg mb-6 min-h-[150px] flex items-center justify-center">
                      {memoryShowCard ? (
                        <div className="text-center">
                          <p className="text-xl font-medium mb-2">Subject:</p>
                          <p className="text-2xl">{memoryCards[memoryCurrentCard].subject}</p>
                          <p className="text-sm text-gray-400 mt-4">Memorize this subject line...</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <p className="text-xl">Was that email subject phishing or legitimate?</p>
                        </div>
                      )}
                    </div>

                    {!memoryShowCard && (
                      <div className="flex justify-center space-x-4">
                        <Button
                          className="bg-green-600 hover:bg-green-700 flex-1 py-6"
                          onClick={() => handleMemoryAnswer(false)}
                        >
                          Legitimate
                        </Button>
                        <Button
                          className="bg-red-600 hover:bg-red-700 flex-1 py-6"
                          onClick={() => handleMemoryAnswer(true)}
                        >
                          Phishing
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="mb-6">
                      <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Memory Game Complete!</h3>
                      <p className="text-xl mb-2">
                        Your Score: {memoryScore}/{memoryCards.length}
                      </p>
                      <p className="text-gray-300">
                        {memoryScore === memoryCards.length
                          ? "Perfect! You have excellent memory and phishing detection skills!"
                          : memoryScore >= memoryCards.length / 2
                            ? "Good job! Your memory and detection skills are strong."
                            : "Keep practicing! Memory is key to spotting patterns in phishing."}
                      </p>
                    </div>
                    <Button variant="outline" onClick={handleRestartMemoryGame} className="flex items-center">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Play Again
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </main>
  )
}
