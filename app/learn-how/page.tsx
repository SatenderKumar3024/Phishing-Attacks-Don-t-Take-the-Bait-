import { Suspense } from "react"
import { Toaster } from "@/components/ui/toaster"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  Shield,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Globe,
} from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Loading from "@/components/loading"
import Footer from "@/components/footer"

export default function LearnHowPage() {
  const emailTips = [
    {
      title: "Check the Sender's Email Address",
      description:
        "Look beyond the display name and check the actual email address. Phishers often use domains that look similar to legitimate ones but with slight variations.",
      example: "From: 'Amazon Support' <support@amazon-secure.com> instead of <support@amazon.com>",
    },
    {
      title: "Hover Before You Click",
      description:
        "Hover your mouse over any links to see the actual URL before clicking. If the URL looks suspicious or doesn't match the expected destination, don't click it.",
      example: "Link appears as 'amazon.com' but hovering shows 'http://amaz0n-account.com/login'",
    },
    {
      title: "Be Wary of Urgent or Threatening Language",
      description:
        "Phishing emails often create a false sense of urgency to pressure you into acting quickly without thinking critically.",
      example: "Your account will be suspended in 24 hours if you don't verify your information immediately!",
    },
    {
      title: "Check for Poor Grammar and Spelling",
      description:
        "Legitimate organizations typically have professional communications. Multiple spelling and grammatical errors can be a red flag.",
      example:
        "Dear Valued Customer, We have notice unusual activity in you're account. Please verified your information.",
    },
    {
      title: "Be Suspicious of Unexpected Attachments",
      description: "Don't open attachments you weren't expecting, especially if they have unusual file extensions.",
      example: "invoice.pdf.exe, document.zip, or urgent-notification.js",
    },
  ]

  const smsTips = [
    {
      title: "Be Skeptical of Unknown Numbers",
      description:
        "If you receive a text from a number you don't recognize, be extra cautious, especially if it contains links or requests for information.",
      example: "Unknown number: 'Your package delivery failed. Click here to reschedule: bit.ly/pkg-dlv'",
    },
    {
      title: "Don't Click Shortened URLs",
      description:
        "Shortened URLs (like bit.ly or tinyurl) hide the actual destination. Avoid clicking these in unexpected text messages.",
      example: "Click here to claim your prize: bit.ly/2xYz3A",
    },
    {
      title: "Verify Independently",
      description:
        "If you receive a text claiming to be from your bank or a service you use, contact them directly through their official app or website, not through the text.",
      example:
        "Instead of clicking a link in a text about your bank account, open your banking app or call the number on your card.",
    },
    {
      title: "Watch for Impersonation",
      description:
        "Smishing attempts often impersonate trusted organizations like delivery services, banks, or government agencies.",
      example: "FedEx: Your package is held at customs. Pay fee: fedex-delivery.co/customs",
    },
  ]

  const callTips = [
    {
      title: "Be Wary of Caller ID Spoofing",
      description:
        "Scammers can fake caller ID information to make it appear as if they're calling from a legitimate organization.",
      example: "Your phone shows 'IRS' or 'Apple Inc.' but it's actually a scammer.",
    },
    {
      title: "Don't Share Personal Information",
      description:
        "Legitimate organizations typically don't call you to request sensitive information like passwords or full credit card numbers.",
      example:
        "Caller: 'This is your bank. We need to verify your identity. Please provide your full Social Security Number.'",
    },
    {
      title: "Beware of Pressure Tactics",
      description: "Scammers often create urgency or use threats to pressure you into making quick decisions.",
      example: "Caller: 'You must pay this tax bill immediately or face arrest within the hour.'",
    },
    {
      title: "Hang Up and Call Back",
      description:
        "If you're unsure about a call claiming to be from a company or agency, hang up and call them back using their official phone number from their website or the back of your card.",
      example:
        "Instead of continuing a suspicious call from 'your bank,' hang up and call the number on the back of your bank card.",
    },
  ]

  const socialTips = [
    {
      title: "Verify Friend Requests",
      description:
        "Be cautious of duplicate friend requests from people you're already connected with. Scammers often create fake profiles of real people.",
      example: "You receive a friend request from someone who appears to be your existing friend or colleague.",
    },
    {
      title: "Be Skeptical of Unexpected Direct Messages",
      description:
        "Be wary of unexpected messages, especially those containing links or requesting information, even if they appear to come from someone you know.",
      example:
        "Message from a friend: 'Hey, check out this video of you! [link]' or 'I'm stuck abroad and need money urgently!'",
    },
    {
      title: "Watch for Fake Giveaways and Contests",
      description:
        "Be suspicious of social media posts or messages about free giveaways, especially those requiring you to click links or provide personal information.",
      example: "Post: 'Apple is giving away 1000 free iPhones! Click here to claim yours!'",
    },
    {
      title: "Check Account Verification",
      description:
        "Look for verified badges on official company accounts. Scammers often create accounts with similar names to legitimate businesses.",
      example: "A fake 'Microsoft Support' account without verification badges messaging you about account issues.",
    },
  ]

  const advancedTips = [
    {
      title: "Implement Email Authentication",
      description: "Use SPF, DKIM, and DMARC to verify email senders and prevent email spoofing.",
      technical:
        "SPF (Sender Policy Framework) specifies which mail servers are allowed to send email on behalf of your domain. DKIM (DomainKeys Identified Mail) adds a digital signature to outgoing messages. DMARC (Domain-based Message Authentication, Reporting & Conformance) tells receiving servers what to do with messages that fail authentication.",
    },
    {
      title: "Use Hardware Security Keys",
      description: "Hardware security keys provide stronger two-factor authentication than SMS or app-based codes.",
      technical:
        "Hardware security keys like YubiKey or Google Titan use cryptographic protocols (FIDO U2F, FIDO2) to authenticate users without sharing secrets across the internet, making them resistant to phishing attacks even if users are tricked into visiting fake websites.",
    },
    {
      title: "Enable HTTPS-Only Mode",
      description: "Configure your browser to only connect to websites using HTTPS, which encrypts your connection.",
      technical:
        "HTTPS-Only Mode forces all connections to use TLS encryption, preventing attackers from intercepting data in transit. This helps identify phishing sites that don't implement proper TLS certificates.",
    },
    {
      title: "Use DNS Filtering",
      description: "Implement DNS filtering to block connections to known phishing and malware domains.",
      technical:
        "DNS filtering services like Quad9, Cloudflare for Families, or enterprise solutions like Cisco Umbrella check domain requests against databases of known malicious sites and prevent connections before they're established.",
    },
    {
      title: "Deploy Anti-Spoofing Controls",
      description: "Implement technical controls to prevent email spoofing and domain impersonation.",
      technical:
        "Beyond SPF/DKIM/DMARC, consider implementing BIMI (Brand Indicators for Message Identification) to display your logo in supporting email clients, making it easier for recipients to identify legitimate emails from your organization.",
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
            <h1 className="text-3xl font-bold">Learn How to Spot Phishing</h1>
          </div>

          <p className="text-gray-300 max-w-3xl mb-12">
            Phishing attacks come in many forms across different communication channels. Learn how to identify and
            protect yourself from these threats with our comprehensive guide.
          </p>

          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid grid-cols-5 mb-8">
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
              <TabsTrigger value="advanced" className="flex items-center">
                <Shield className="h-4 w-4 mr-2" /> Advanced
              </TabsTrigger>
            </TabsList>

            <TabsContent value="email" className="mt-0">
              <Card className="bg-gray-900 mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="h-5 w-5 mr-2 text-blue-400" />
                    Email Phishing Prevention
                  </CardTitle>
                  <CardDescription>
                    Email remains the most common vector for phishing attacks. Learn how to identify suspicious emails.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {emailTips.map((tip, index) => (
                      <div key={index} className="border-b border-gray-800 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-medium mb-2 flex items-center">
                          <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
                          {tip.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{tip.description}</p>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm text-gray-400">Example:</p>
                          <p className="text-sm">{tip.example}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                  Real-World Email Phishing Example
                </h3>
                <div className="bg-gray-800 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">Microsoft Security Team</p>
                      <p className="text-sm text-gray-400">security-alert@microsoft-secure.com</p>
                    </div>
                    <Badge className="bg-red-600">Phishing</Badge>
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
                    <p className="mb-3 text-blue-400 underline">https://microsoft-secure-login.com/verify</p>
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

                <div className="space-y-2">
                  <p className="font-medium">Red Flags in this Email:</p>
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
                </div>
              </div>
            </TabsContent>

            <TabsContent value="sms" className="mt-0">
              <Card className="bg-gray-900 mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-green-400" />
                    SMS Phishing (Smishing) Prevention
                  </CardTitle>
                  <CardDescription>
                    SMS phishing, or "smishing," uses text messages to trick you into revealing information or
                    installing malware.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {smsTips.map((tip, index) => (
                      <div key={index} className="border-b border-gray-800 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-medium mb-2 flex items-center">
                          <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
                          {tip.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{tip.description}</p>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm text-gray-400">Example:</p>
                          <p className="text-sm">{tip.example}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                  Real-World SMS Phishing Example
                </h3>
                <div className="bg-gray-800 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <p className="font-medium">Unknown Number</p>
                    <Badge className="bg-red-600">Phishing</Badge>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <p>
                      FEDEX: Your package is waiting for delivery. Update delivery preferences:
                      hxxp://fedex-delivery.co/update
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Red Flags in this SMS:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Suspicious URL (not fedex.com)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Vague information about the package</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creates urgency to take action</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>From an unknown number</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="call" className="mt-0">
              <Card className="bg-gray-900 mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-red-400" />
                    Phone Phishing (Vishing) Prevention
                  </CardTitle>
                  <CardDescription>
                    Voice phishing, or "vishing," uses phone calls to trick victims into revealing sensitive information
                    or making payments.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {callTips.map((tip, index) => (
                      <div key={index} className="border-b border-gray-800 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-medium mb-2 flex items-center">
                          <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
                          {tip.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{tip.description}</p>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm text-gray-400">Example:</p>
                          <p className="text-sm">{tip.example}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                  Real-World Phone Phishing Example
                </h3>
                <div className="bg-gray-800 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">Incoming Call</p>
                      <p className="text-sm text-gray-400">Displayed as: "IRS Tax Department"</p>
                    </div>
                    <Badge className="bg-red-600">Phishing</Badge>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <p className="italic">
                      "Hello, this is Agent Johnson from the IRS. We've found a serious issue with your tax return and
                      there's a warrant out for your arrest. To resolve this immediately, you need to pay the
                      outstanding balance using gift cards."
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Red Flags in this Call:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Threats of arrest or legal action</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Requests for gift cards (IRS never does this)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creates urgency and fear</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Likely spoofed caller ID</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="social" className="mt-0">
              <Card className="bg-gray-900 mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2 text-purple-400" />
                    Social Media Phishing Prevention
                  </CardTitle>
                  <CardDescription>
                    Social media platforms are increasingly being used for phishing attacks, targeting users through
                    fake profiles, messages, and posts.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {socialTips.map((tip, index) => (
                      <div key={index} className="border-b border-gray-800 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-medium mb-2 flex items-center">
                          <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
                          {tip.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{tip.description}</p>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm text-gray-400">Example:</p>
                          <p className="text-sm">{tip.example}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-yellow-400" />
                  Real-World Social Media Phishing Example
                </h3>
                <div className="bg-gray-800 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center mr-3">
                        <span>👤</span>
                      </div>
                      <div>
                        <p className="font-medium">John Smith (Your Friend)</p>
                        <p className="text-xs text-gray-400">Direct Message</p>
                      </div>
                    </div>
                    <Badge className="bg-red-600">Phishing</Badge>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <p>
                      Hey! I'm stuck in London and my wallet was stolen. Can you send me $500 via Western Union so I can
                      get a flight home? I'll pay you back as soon as I return.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Red Flags in this Message:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Unexpected emergency situation</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Request for money via wire transfer</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Creates urgency</span>
                    </li>
                    <li className="flex items-center">
                      <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Likely a hacked or impersonated account</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="advanced" className="mt-0">
              <Card className="bg-gray-900 mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-blue-400" />
                    Advanced Technical Protections
                  </CardTitle>
                  <CardDescription>
                    Beyond basic awareness, these technical measures can provide additional layers of protection against
                    sophisticated phishing attacks.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {advancedTips.map((tip, index) => (
                      <div key={index} className="border-b border-gray-800 pb-6 last:border-0 last:pb-0">
                        <h3 className="text-lg font-medium mb-2 flex items-center">
                          <CheckCircle2 className="h-5 w-5 mr-2 text-green-500" />
                          {tip.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{tip.description}</p>
                        <div className="bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm text-gray-400">Technical Details:</p>
                          <p className="text-sm">{tip.technical}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Additional Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a
                    href="https://www.cisa.gov/topics/cyber-threats-and-advisories/phishing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">CISA: Phishing Guidance</p>
                      <p className="text-sm text-gray-400">Cybersecurity & Infrastructure Security Agency resources</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </a>

                  <a
                    href="https://www.ftc.gov/business-guidance/small-business/cybersecurity/phishing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">FTC: Phishing Protection</p>
                      <p className="text-sm text-gray-400">Federal Trade Commission guidance on phishing</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </a>

                  <a
                    href="https://www.sans.org/security-awareness-training/resources/stop-phish"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">SANS: Anti-Phishing Training</p>
                      <p className="text-sm text-gray-400">Security awareness resources from SANS Institute</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </a>

                  <a
                    href="https://attack.mitre.org/techniques/T1566/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">MITRE ATT&CK: Phishing</p>
                      <p className="text-sm text-gray-400">Technical details on phishing attack techniques</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </a>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <Footer />
      </Suspense>
    </main>
  )
}
