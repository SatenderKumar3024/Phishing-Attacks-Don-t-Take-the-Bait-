"use client"

import { useState } from "react"
import { Toaster } from "@/components/ui/toaster"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, AlertTriangle, CheckCircle2, XCircle, Search, Copy, Mail, Info, Globe } from "lucide-react"
import Link from "next/link"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import Footer from "@/components/footer"

export default function FakeEmailInspectorPage() {
  const { toast } = useToast()
  const [emailContent, setEmailContent] = useState("")
  const [emailSubject, setEmailSubject] = useState("")
  const [emailSender, setEmailSender] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<null | {
    score: number
    verdict: string
    redFlags: string[]
    spfResult?: string
    dkimResult?: string
    dmarcResult?: string
    senderDomain?: string
    returnPathDomain?: string
    headerAnalysis?: string[]
  }>(null)

  const [headerInput, setHeaderInput] = useState("")
  const [headerAnalysisResults, setHeaderAnalysisResults] = useState<null | {
    spf: string
    dkim: string
    dmarc: string
    returnPath: string
    receivedFrom: string[]
    verdict: string
    issues: string[]
  }>(null)

  const [urlInput, setUrlInput] = useState("")
  const [urlAnalysisResults, setUrlAnalysisResults] = useState<null | {
    originalUrl: string
    decodedUrl?: string
    domain: string
    suspicious: boolean
    issues: string[]
  }>(null)

  const analyzeEmail = () => {
    setIsAnalyzing(true)

    // Simulate analysis delay
    setTimeout(() => {
      const redFlags = []
      let score = 0

      // Check for urgent language
      const urgentWords = [
        "urgent",
        "immediately",
        "alert",
        "attention",
        "important",
        "suspended",
        "verify",
        "restricted",
      ]
      const hasUrgentLanguage = urgentWords.some(
        (word) => emailContent.toLowerCase().includes(word) || emailSubject.toLowerCase().includes(word),
      )

      if (hasUrgentLanguage) {
        redFlags.push("Contains urgent or threatening language")
        score += 25
      }

      // Check for suspicious sender domain
      const commonDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com", "icloud.com"]
      const suspiciousDomains = ["microsoft-support.com", "apple-id.co", "paypal-secure.com", "accounts-google.com"]

      const senderDomain = emailSender.split("@")[1]?.toLowerCase()

      if (suspiciousDomains.includes(senderDomain)) {
        redFlags.push("Sender domain impersonates a known company")
        score += 35
      }

      if (senderDomain && senderDomain.includes("-") && !commonDomains.includes(senderDomain)) {
        redFlags.push("Sender domain contains suspicious hyphens")
        score += 15
      }

      // Check for suspicious links
      const linkRegex = /https?:\/\/[^\s]+/g
      const links = emailContent.match(linkRegex) || []

      const suspiciousLinkPatterns = ["bit.ly", "tinyurl", "goo.gl", "secure-", "login-", "verify-"]
      const hasSuspiciousLinks = links.some((link) => suspiciousLinkPatterns.some((pattern) => link.includes(pattern)))

      if (hasSuspiciousLinks) {
        redFlags.push("Contains suspicious or shortened links")
        score += 30
      }

      // Check for requests for personal information
      const personalInfoWords = [
        "password",
        "credit card",
        "ssn",
        "social security",
        "bank account",
        "login",
        "credentials",
      ]
      const requestsPersonalInfo = personalInfoWords.some((word) => emailContent.toLowerCase().includes(word))

      if (requestsPersonalInfo) {
        redFlags.push("Requests sensitive personal information")
        score += 30
      }

      // Check for poor grammar or spelling
      const grammarIssues = ["kindly", "please to", "your are", "to verified", "informations"]
      const hasPoorGrammar = grammarIssues.some((issue) => emailContent.toLowerCase().includes(issue))

      if (hasPoorGrammar) {
        redFlags.push("Contains poor grammar or spelling")
        score += 15
      }

      // Generate mock email authentication results
      const spfResult = Math.random() > 0.5 ? "pass" : "fail"
      const dkimResult = Math.random() > 0.5 ? "pass" : "fail"
      const dmarcResult = Math.random() > 0.5 ? "pass" : "fail"

      if (spfResult === "fail" || dkimResult === "fail" || dmarcResult === "fail") {
        redFlags.push("Email authentication failure")
        score += 25
      }

      // Generate verdict
      let verdict = "Legitimate"
      if (score >= 70) {
        verdict = "High Risk - Likely Phishing"
      } else if (score >= 40) {
        verdict = "Medium Risk - Suspicious"
      } else if (score >= 20) {
        verdict = "Low Risk - Exercise Caution"
      }

      setAnalysisResults({
        score,
        verdict,
        redFlags,
        spfResult,
        dkimResult,
        dmarcResult,
        senderDomain,
        returnPathDomain: senderDomain, // Simplified for demo
      })

      setIsAnalyzing(false)
    }, 1500)
  }

  const analyzeHeaders = () => {
    setIsAnalyzing(true)

    // Simulate analysis delay
    setTimeout(() => {
      const issues = []

      // Parse received headers (simplified for demo)
      const receivedHeaders = headerInput
        .split("\n")
        .filter((line) => line.startsWith("Received:"))
        .map((line) => line.replace("Received:", "").trim())

      // Extract SPF, DKIM, DMARC results
      const spfLine = headerInput.split("\n").find((line) => line.toLowerCase().includes("spf="))
      const dkimLine = headerInput.split("\n").find((line) => line.toLowerCase().includes("dkim="))
      const dmarcLine = headerInput.split("\n").find((line) => line.toLowerCase().includes("dmarc="))

      const spfResult = spfLine ? (spfLine.toLowerCase().includes("pass") ? "pass" : "fail") : "not found"

      const dkimResult = dkimLine ? (dkimLine.toLowerCase().includes("pass") ? "pass" : "fail") : "not found"

      const dmarcResult = dmarcLine ? (dmarcLine.toLowerCase().includes("pass") ? "pass" : "fail") : "not found"

      // Extract return path
      const returnPathLine = headerInput.split("\n").find((line) => line.toLowerCase().startsWith("return-path:"))
      const returnPath = returnPathLine ? returnPathLine.replace("Return-Path:", "").trim() : "not found"

      // Check for issues
      if (spfResult !== "pass") {
        issues.push("SPF authentication failed or not found")
      }

      if (dkimResult !== "pass") {
        issues.push("DKIM signature failed or not found")
      }

      if (dmarcResult !== "pass") {
        issues.push("DMARC policy failed or not found")
      }

      // Check for mismatched domains
      const fromLine = headerInput.split("\n").find((line) => line.toLowerCase().startsWith("from:"))
      const fromDomain = fromLine ? fromLine.split("@")[1]?.split(">")[0]?.trim() : null

      const returnPathDomain = returnPath.includes("@") ? returnPath.split("@")[1]?.replace(">", "").trim() : null

      if (fromDomain && returnPathDomain && fromDomain !== returnPathDomain) {
        issues.push("From domain does not match Return-Path domain")
      }

      // Generate verdict
      let verdict = "Legitimate"
      if (issues.length >= 3) {
        verdict = "High Risk - Likely Phishing"
      } else if (issues.length >= 1) {
        verdict = "Suspicious - Potential Spoofing"
      }

      setHeaderAnalysisResults({
        spf: spfResult,
        dkim: dkimResult,
        dmarc: dmarcResult,
        returnPath,
        receivedFrom: receivedHeaders,
        verdict,
        issues,
      })

      setIsAnalyzing(false)
    }, 1500)
  }

  const analyzeUrl = () => {
    setIsAnalyzing(true)

    // Simulate analysis delay
    setTimeout(() => {
      const issues = []

      // Decode URL if encoded
      let decodedUrl = urlInput
      if (urlInput.includes("%")) {
        try {
          decodedUrl = decodeURIComponent(urlInput)
        } catch (e) {
          decodedUrl = urlInput
        }
      }

      // Extract domain
      let domain = ""
      try {
        domain = new URL(decodedUrl).hostname
      } catch (e) {
        try {
          domain = new URL("http://" + decodedUrl).hostname
        } catch (e2) {
          domain = decodedUrl.split("/")[0]
        }
      }

      // Check for suspicious patterns
      const suspiciousPatterns = [
        { pattern: /bit\.ly|tinyurl\.com|goo\.gl/, issue: "URL shortener detected" },
        { pattern: /secure|login|verify|account/, issue: "Contains security-related keywords" },
        { pattern: /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, issue: "IP address instead of domain name" },
        { pattern: /-/, issue: "Domain contains hyphens (potential typosquatting)" },
        { pattern: /paypal.*\.(?!com|co\.uk)/i, issue: "Potential PayPal domain spoofing" },
        { pattern: /microsoft.*\.(?!com|net)/i, issue: "Potential Microsoft domain spoofing" },
        { pattern: /apple.*\.(?!com)/i, issue: "Potential Apple domain spoofing" },
        { pattern: /amazon.*\.(?!com|co\.uk|ca)/i, issue: "Potential Amazon domain spoofing" },
      ]

      suspiciousPatterns.forEach(({ pattern, issue }) => {
        if (pattern.test(domain)) {
          issues.push(issue)
        }
      })

      // Check for deceptive URLs
      if (decodedUrl !== urlInput) {
        if (decodedUrl.includes("@")) {
          issues.push("URL contains @ symbol (can be used to hide actual destination)")
        }

        if (decodedUrl.includes("javascript:")) {
          issues.push("URL contains JavaScript code (potentially malicious)")
        }
      }

      const suspicious = issues.length > 0

      setUrlAnalysisResults({
        originalUrl: urlInput,
        decodedUrl: decodedUrl !== urlInput ? decodedUrl : undefined,
        domain,
        suspicious,
        issues,
      })

      setIsAnalyzing(false)
    }, 1000)
  }

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied to clipboard",
        description: "The text has been copied to your clipboard.",
      })
    })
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
          <h1 className="text-3xl font-bold">Email & URL Inspector</h1>
        </div>

        <p className="text-gray-300 max-w-3xl mb-8">
          Analyze suspicious emails, headers, and URLs to identify potential phishing attempts. This tool helps you
          understand the technical indicators of phishing.
        </p>

        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="email">Email Content Analysis</TabsTrigger>
            <TabsTrigger value="headers">Email Header Analysis</TabsTrigger>
            <TabsTrigger value="url">URL Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="email" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-blue-400" />
                  Email Content Analysis
                </CardTitle>
                <CardDescription>
                  Analyze email content for common phishing indicators and get a risk assessment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="email-sender" className="block text-sm font-medium mb-1">
                      Sender Email Address
                    </label>
                    <Input
                      id="email-sender"
                      placeholder="e.g., security@microsoft-secure.com"
                      value={emailSender}
                      onChange={(e) => setEmailSender(e.target.value)}
                      className="bg-gray-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="email-subject" className="block text-sm font-medium mb-1">
                      Email Subject
                    </label>
                    <Input
                      id="email-subject"
                      placeholder="e.g., URGENT: Your account has been compromised"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="bg-gray-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="email-content" className="block text-sm font-medium mb-1">
                      Email Body Content
                    </label>
                    <Textarea
                      id="email-content"
                      placeholder="Paste the email content here..."
                      value={emailContent}
                      onChange={(e) => setEmailContent(e.target.value)}
                      className="bg-gray-800 min-h-[200px]"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      onClick={analyzeEmail}
                      disabled={isAnalyzing || !emailContent || !emailSender}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {isAnalyzing ? (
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
                          Analyzing...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Search className="mr-2 h-4 w-4" />
                          Analyze Email
                        </span>
                      )}
                    </Button>
                  </div>
                </div>

                {analysisResults && (
                  <div className="mt-8 border-t border-gray-800 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-medium">Analysis Results</h3>
                      <Badge
                        className={`
                          ${
                            analysisResults.score >= 70
                              ? "bg-red-600"
                              : analysisResults.score >= 40
                                ? "bg-yellow-600"
                                : "bg-green-600"
                          }
                        `}
                      >
                        {analysisResults.verdict}
                      </Badge>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-medium mb-2 flex items-center">
                          <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                          Detected Red Flags
                        </h4>
                        {analysisResults.redFlags.length > 0 ? (
                          <ul className="space-y-2">
                            {analysisResults.redFlags.map((flag, index) => (
                              <li key={index} className="flex items-center">
                                <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                                <span>{flag}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-gray-400">No significant red flags detected.</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">SPF Authentication</p>
                          <p
                            className={`font-medium ${analysisResults.spfResult === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {analysisResults.spfResult === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> Fail
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">DKIM Signature</p>
                          <p
                            className={`font-medium ${analysisResults.dkimResult === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {analysisResults.dkimResult === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> Fail
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">DMARC Policy</p>
                          <p
                            className={`font-medium ${analysisResults.dmarcResult === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {analysisResults.dmarcResult === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> Fail
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30">
                        <h4 className="font-medium mb-2">Risk Score: {analysisResults.score}/100</h4>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full ${
                              analysisResults.score >= 70
                                ? "bg-red-600"
                                : analysisResults.score >= 40
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                            style={{ width: `${analysisResults.score}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs mt-1">
                          <span>Safe</span>
                          <span>Suspicious</span>
                          <span>Dangerous</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="headers" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Info className="h-5 w-5 mr-2 text-green-400" />
                  Email Header Analysis
                </CardTitle>
                <CardDescription>Analyze email headers to detect spoofing and authentication issues.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label htmlFor="email-headers" className="block text-sm font-medium">
                        Email Headers
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs"
                        onClick={() => {
                          setHeaderInput(`Received: from mail-wr1-f41.google.com (mail-wr1-f41.google.com [209.85.221.41])
        by mx.example.com (Postfix) with ESMTPS id 7B341F8801
        for <recipient@example.com>; Mon, 20 May 2025 10:11:12 -0700 (PDT)
Received: by mail-wr1-f41.google.com with SMTP id a16-20020a17090a708c00b006d5e0f44685sf13720720wmq.1
        for <recipient@example.com>; Mon, 20 May 2025 10:11:12 -0700 (PDT)
DKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed;
        d=gmail.com; s=20230601; t=1716225072; x=1716829872;
        h=to:subject:message-id:date:from:mime-version:from:to:cc:subject
         :date:message-id:reply-to;
        bh=KYsQQdLWvzZMfStZpn7jJkR8dZB9YLpKP1HCKmrKSCE=;
        b=Gy8VQasdfe3QWErasdfLKJHasdflkjQWERasdflkjQWERTasdfasdfQWERTYasdfasdf==
Return-Path: <sender@gmail.com>
Received-SPF: pass (example.com: domain of sender@gmail.com designates 209.85.221.41 as permitted sender) client-ip=209.85.221.41;
Authentication-Results: mx.example.com;
       dkim=pass header.i=@gmail.com header.s=20230601;
       spf=pass (example.com: domain of sender@gmail.com designates 209.85.221.41 as permitted sender) smtp.mailfrom=sender@gmail.com;
       dmarc=pass (p=NONE sp=QUARANTINE dis=NONE) header.from=gmail.com
From: "John Doe" <sender@gmail.com>
Subject: Meeting tomorrow
Date: Mon, 20 May 2025 10:11:12 -0700
To: recipient@example.com`)
                        }}
                      >
                        Load Example
                      </Button>
                    </div>
                    <Textarea
                      id="email-headers"
                      placeholder="Paste the full email headers here..."
                      value={headerInput}
                      onChange={(e) => setHeaderInput(e.target.value)}
                      className="bg-gray-800 min-h-[250px] font-mono text-sm"
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      Tip: In most email clients, you can view headers by selecting "Show Original" or "View Source"
                      from the message options.
                    </p>
                  </div>

                  <div className="pt-2">
                    <Button
                      onClick={analyzeHeaders}
                      disabled={isAnalyzing || !headerInput}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {isAnalyzing ? (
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
                          Analyzing...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Search className="mr-2 h-4 w-4" />
                          Analyze Headers
                        </span>
                      )}
                    </Button>
                  </div>
                </div>

                {headerAnalysisResults && (
                  <div className="mt-8 border-t border-gray-800 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-medium">Header Analysis Results</h3>
                      <Badge
                        className={`
                          ${
                            headerAnalysisResults.verdict.includes("High Risk")
                              ? "bg-red-600"
                              : headerAnalysisResults.verdict.includes("Suspicious")
                                ? "bg-yellow-600"
                                : "bg-green-600"
                          }
                        `}
                      >
                        {headerAnalysisResults.verdict}
                      </Badge>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">SPF Authentication</p>
                          <p
                            className={`font-medium ${headerAnalysisResults.spf === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {headerAnalysisResults.spf === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> {headerAnalysisResults.spf}
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">DKIM Signature</p>
                          <p
                            className={`font-medium ${headerAnalysisResults.dkim === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {headerAnalysisResults.dkim === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> {headerAnalysisResults.dkim}
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-1">DMARC Policy</p>
                          <p
                            className={`font-medium ${headerAnalysisResults.dmarc === "pass" ? "text-green-400" : "text-red-400"}`}
                          >
                            {headerAnalysisResults.dmarc === "pass" ? (
                              <span className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Pass
                              </span>
                            ) : (
                              <span className="flex items-center">
                                <XCircle className="h-4 w-4 mr-1" /> {headerAnalysisResults.dmarc}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-medium mb-2">Return Path</h4>
                        <div className="bg-gray-800 p-3 rounded-lg flex justify-between items-center">
                          <code className="text-sm">{headerAnalysisResults.returnPath}</code>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => handleCopyToClipboard(headerAnalysisResults.returnPath)}
                          >
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">Copy</span>
                          </Button>
                        </div>
                      </div>

                      {headerAnalysisResults.issues.length > 0 && (
                        <div>
                          <h4 className="text-lg font-medium mb-2 flex items-center">
                            <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                            Detected Issues
                          </h4>
                          <ul className="space-y-2">
                            {headerAnalysisResults.issues.map((issue, index) => (
                              <li key={index} className="flex items-center">
                                <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                                <span>{issue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h4 className="text-lg font-medium mb-2">Email Path</h4>
                        <div className="bg-gray-800 p-4 rounded-lg">
                          <p className="text-sm text-gray-400 mb-2">Message traveled through these servers:</p>
                          <ol className="space-y-2 list-decimal list-inside">
                            {headerAnalysisResults.receivedFrom.map((server, index) => (
                              <li key={index} className="text-sm font-mono break-all pl-2">
                                {server}
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="url" className="mt-0">
            <Card className="bg-gray-900">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2 text-purple-400" />
                  URL Analysis
                </CardTitle>
                <CardDescription>
                  Analyze URLs to detect phishing links, URL shorteners, and other suspicious patterns.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label htmlFor="url-input" className="block text-sm font-medium">
                        URL to Analyze
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs"
                        onClick={() => {
                          setUrlInput("https://microsoft-account-verify.com/secure/login.php?token=12345")
                        }}
                      >
                        Load Example
                      </Button>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        id="url-input"
                        placeholder="e.g., https://bit.ly/3xR92s or microsoft-secure-login.com"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        className="bg-gray-800"
                      />
                      <Button
                        onClick={analyzeUrl}
                        disabled={isAnalyzing || !urlInput}
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        {isAnalyzing ? (
                          <svg
                            className="animate-spin h-5 w-5 text-white"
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
                        ) : (
                          <Search className="h-5 w-5" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Enter any URL you suspect might be phishing to analyze it.
                    </p>
                  </div>
                </div>

                {urlAnalysisResults && (
                  <div className="mt-8 border-t border-gray-800 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-medium">URL Analysis Results</h3>
                      <Badge className={urlAnalysisResults.suspicious ? "bg-red-600" : "bg-green-600"}>
                        {urlAnalysisResults.suspicious ? "Suspicious" : "Likely Safe"}
                      </Badge>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm text-gray-400 mb-1">Original URL</h4>
                        <div className="bg-gray-800 p-3 rounded-lg flex justify-between items-center">
                          <code className="text-sm break-all">{urlAnalysisResults.originalUrl}</code>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 ml-2 flex-shrink-0"
                            onClick={() => handleCopyToClipboard(urlAnalysisResults.originalUrl)}
                          >
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">Copy</span>
                          </Button>
                        </div>
                      </div>

                      {urlAnalysisResults.decodedUrl && (
                        <div>
                          <h4 className="text-sm text-gray-400 mb-1">Decoded URL</h4>
                          <div className="bg-gray-800 p-3 rounded-lg flex justify-between items-center">
                            <code className="text-sm break-all">{urlAnalysisResults.decodedUrl}</code>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 ml-2 flex-shrink-0"
                              onClick={() => handleCopyToClipboard(urlAnalysisResults.decodedUrl)}
                            >
                              <Copy className="h-4 w-4" />
                              <span className="sr-only">Copy</span>
                            </Button>
                          </div>
                        </div>
                      )}

                      <div>
                        <h4 className="text-sm text-gray-400 mb-1">Domain</h4>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <code className="text-sm">{urlAnalysisResults.domain}</code>
                        </div>
                      </div>

                      {urlAnalysisResults.issues.length > 0 && (
                        <div>
                          <h4 className="text-lg font-medium mb-2 flex items-center">
                            <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                            Suspicious Indicators
                          </h4>
                          <ul className="space-y-2">
                            {urlAnalysisResults.issues.map((issue, index) => (
                              <li key={index} className="flex items-center">
                                <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                                <span>{issue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30">
                        <h4 className="font-medium mb-2">Safety Tips</h4>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start">
                            <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 mt-1.5"></span>
                            <span>Always check the domain name carefully before entering credentials</span>
                          </li>
                          <li className="flex items-start">
                            <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 mt-1.5"></span>
                            <span>Be wary of URLs containing brand names with hyphens or misspellings</span>
                          </li>
                          <li className="flex items-start">
                            <span className="h-2 w-2 bg-blue-500 rounded-full mr-2 mt-1.5"></span>
                            <span>Don't trust shortened URLs in emails or messages from unknown senders</span>
                          </li>
                        </ul>
                      </div>
                    </div>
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
