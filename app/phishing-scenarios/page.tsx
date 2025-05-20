import { Suspense } from "react"
import { Toaster } from "@/components/ui/toaster"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, AlertTriangle, DollarSign, Briefcase, Heart, GraduationCap, AlertCircle } from "lucide-react"
import Link from "next/link"
import Loading from "@/components/loading"
import Footer from "@/components/footer"

export default function PhishingScenariosPage() {
  const scenarios = [
    {
      id: "bec",
      title: "CEO Fraud / Business Email Compromise",
      icon: <DollarSign className="h-6 w-6 text-green-400" />,
      description:
        "Business Email Compromise (BEC) is a sophisticated scam targeting businesses that work with foreign suppliers or regularly perform wire transfers. Attackers impersonate executives or trusted vendors to trick employees into transferring funds.",
      example:
        "From: ceo@company-name.co\nTo: finance@company.com\nSubject: Urgent Wire Transfer\n\nI need you to process a wire transfer of $24,500 to our new supplier. This is urgent and confidential. Let me know once it's done.\n\nSent from my iPhone",
      mitreId: "T1534",
      mitreTactic: "Internal Spearphishing",
      redFlags: [
        "Urgent request for wire transfer",
        "Unusual recipient or amount",
        "Pressure for secrecy",
        "Slight variation in email domain",
        "Unavailability for verification",
      ],
      prevention: [
        "Implement verification protocols for financial requests",
        "Train employees to verify unusual requests via phone",
        "Set up DMARC, SPF, and DKIM email authentication",
        "Create approval workflows for transfers above certain amounts",
      ],
      color: "green",
    },
    {
      id: "invoice",
      title: "Fake Invoice Scam",
      icon: <AlertCircle className="h-6 w-6 text-red-400" />,
      description:
        "Fake invoice scams involve sending fraudulent invoices or payment notifications that appear to be from trusted companies like Amazon, PayPal, or eBay. They create urgency by claiming a large unauthorized charge has been made to your account.",
      example:
        "From: billing@amazon-support.com\nTo: victim@email.com\nSubject: Your Amazon Order #A20X-7391045-X has been processed\n\nYour order of iPhone 13 Pro Max ($1,249.99) has been processed. If you did not make this purchase, click here immediately to dispute the charge.",
      mitreId: "T1566.001",
      mitreTactic: "Spearphishing Attachment",
      redFlags: [
        "Urgent action required",
        "Suspicious attachments",
        "Requests for payment information",
        "Generic greetings",
        "Pressure tactics",
        "Suspicious domain (amazon-support.com vs amazon.com)",
      ],
      prevention: [
        "Verify charges directly through the official website or app",
        "Never click links in unexpected emails about charges",
        "Check the sender's email address carefully",
        "Use credit cards with fraud protection for online purchases",
      ],
      color: "red",
    },
    {
      id: "romance",
      title: "Romance Scam",
      icon: <Heart className="h-6 w-6 text-pink-400" />,
      description:
        "Romance scams occur when a criminal adopts a fake online identity to gain a victim's affection and trust. The scammer then uses the illusion of a romantic relationship to manipulate and/or steal from the victim, often requesting money for emergencies, hospital bills, or travel expenses.",
      example:
        "From: James_Miller85@gmail.com\nTo: victim@email.com\nSubject: Missing you\n\nMy dear, I miss you so much. I'm still stuck in London and my wallet was stolen yesterday. I can't access my bank account and need $2,000 for a flight home. I promise I'll pay you back as soon as I return. Please help me, I'm desperate.",
      mitreId: "T1566.003",
      mitreTactic: "Spearphishing via Service",
      redFlags: [
        "Rapid emotional attachment",
        "Never able to video chat",
        "Requests for money or gifts",
        "Stories of hardship",
        "Plans to meet always fall through",
        "Too perfect profile or appearance",
      ],
      prevention: [
        "Research the person's profile and photos (reverse image search)",
        "Never send money to someone you haven't met in person",
        "Be wary of people who can't video chat or meet in person",
        "Discuss the relationship with friends or family for perspective",
      ],
      color: "pink",
    },
    {
      id: "university",
      title: "University Phishing Email",
      icon: <GraduationCap className="h-6 w-6 text-blue-400" />,
      description:
        "University phishing attacks target students and faculty by impersonating university IT departments, administration, or educational platforms. These attacks often claim there's an urgent issue with the target's account, grades, financial aid, or email access.",
      example:
        "From: helpdesk@university-system.com\nTo: student@university.edu\nSubject: URGENT: Your University Account Will Be Suspended\n\nDear Student,\n\nYour university account will be suspended due to storage limitations. Click here to validate your account and keep it active: https://university-validate.com",
      mitreId: "T1566.002",
      mitreTactic: "Spearphishing Link",
      redFlags: [
        "Urgent account action required",
        "Suspicious links to login pages",
        "Threats of account suspension",
        "Requests for credentials",
        "Poor grammar or spelling",
        "Non-university domain in sender address",
      ],
      prevention: [
        "Access university portals directly by typing the URL",
        "Verify communications with your university IT department",
        "Check sender email addresses carefully",
        "Use multi-factor authentication for university accounts",
      ],
      color: "blue",
    },
    {
      id: "job",
      title: "Job Offer Phishing",
      icon: <Briefcase className="h-6 w-6 text-purple-400" />,
      description:
        "Job offer phishing scams target job seekers with too-good-to-be-true employment opportunities. These scams often promise high pay for minimal work, remote positions, and immediate hiring without interviews. The goal is to collect personal information or to set up fake payment schemes.",
      example:
        "From: hr@remote-careers-intl.com\nTo: victim@email.com\nSubject: Your application has been approved\n\nCongratulations! Based on your profile, you've been selected for our remote data entry position ($35/hour). To start immediately, please fill out this form with your full name, address, SSN, and bank details for direct deposit.",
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
      prevention: [
        "Research the company thoroughly before providing information",
        "Never provide SSN or banking details before formal employment",
        "Be skeptical of jobs with minimal qualifications but high pay",
        "Use legitimate job platforms with verification processes",
      ],
      color: "purple",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <Toaster />
      <Suspense fallback={<Loading />}>
        <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
          <div className="flex items-center mb-8">
            <Link href="/">
              <Button variant="outline" size="sm" className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">Advanced Phishing Scenarios</h1>
          </div>

          <p className="text-gray-300 max-w-3xl mb-12">
            Explore detailed examples of sophisticated phishing attacks, their characteristics, and how to protect
            yourself. Each scenario includes real-world examples, red flags to watch for, and prevention strategies.
          </p>

          <div className="space-y-12">
            {scenarios.map((scenario) => (
              <Card key={scenario.id} className={`bg-gray-900 border-${scenario.color}-500/30`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-full bg-${scenario.color}-900/20 mr-3`}>{scenario.icon}</div>
                      <div>
                        <CardTitle className="text-2xl">{scenario.title}</CardTitle>
                        <CardDescription className="text-gray-400">
                          MITRE ATT&CK: {scenario.mitreId} - {scenario.mitreTactic}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className={`bg-${scenario.color}-900/30 text-${scenario.color}-300`}>
                      High Risk
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Description</h3>
                    <p className="text-gray-300">{scenario.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Example</h3>
                    <div
                      className={`bg-${scenario.color}-900/10 border border-${scenario.color}-500/30 p-4 rounded-lg`}
                    >
                      <pre className="whitespace-pre-wrap text-sm font-mono text-gray-300">{scenario.example}</pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-red-400" /> Red Flags
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {scenario.redFlags.map((flag, i) => (
                        <li key={i} className="flex items-center">
                          <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Prevention Strategies</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {scenario.prevention.map((strategy, i) => (
                        <li key={i} className="flex items-center">
                          <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                          <span>{strategy}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-gray-800 pt-4">
                  <p className="text-sm text-gray-400">
                    Remember: If something seems too good to be true or creates undue urgency, it's likely a phishing
                    attempt.
                  </p>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
        <Footer />
      </Suspense>
    </main>
  )
}
