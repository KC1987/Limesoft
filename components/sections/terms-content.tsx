"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { ChevronRight, Mail, Phone, FileText, Users, CreditCard, Shield, AlertTriangle, Settings, Scale, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const sections = [
  {
    id: "acceptance-terms",
    title: "Acceptance of Terms",
    icon: FileText,
    content: {
      intro: "By accessing or using Limesoft's services, you agree to be bound by these Terms of Service and all applicable laws and regulations.",
      subsections: [
        {
          title: "Agreement Formation",
          items: [
            "These terms constitute a legally binding agreement between you and Limesoft",
            "By using our services, you confirm you have read, understood, and agree to these terms",
            "If you do not agree to these terms, you must not use our services",
            "These terms apply to all users, including clients, visitors, and business partners"
          ]
        },
        {
          title: "Capacity to Enter Agreement",
          items: [
            "You must be at least 18 years old or have legal capacity to enter contracts",
            "If representing a company, you must have authority to bind that entity",
            "You confirm all information provided is accurate and complete",
            "You will update information as necessary to maintain accuracy"
          ]
        }
      ]
    }
  },
  {
    id: "services-description",
    title: "Description of Services",
    icon: Settings,
    content: {
      intro: "Limesoft provides web development, software development, and related digital services to businesses and organizations worldwide.",
      subsections: [
        {
          title: "Core Services",
          items: [
            "Custom web application development and design",
            "Mobile application development for iOS and Android",
            "E-commerce platform development and integration",
            "Software consulting and technical advisory services",
            "Maintenance and support for existing applications",
            "Digital transformation and modernization projects"
          ]
        },
        {
          title: "Service Delivery",
          items: [
            "Services are provided remotely unless otherwise agreed",
            "Project timelines and deliverables are specified in individual contracts",
            "We reserve the right to subcontract work to qualified partners",
            "Regular communication and progress updates throughout projects"
          ]
        },
        {
          title: "Service Modifications",
          items: [
            "We may modify, suspend, or discontinue services with notice",
            "Changes to ongoing projects require mutual written agreement",
            "Service improvements may be implemented without prior notice",
            "Deprecated technologies may be phased out with reasonable notice"
          ]
        }
      ]
    }
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities and Conduct",
    icon: Users,
    content: {
      intro: "Clients and users of our services have certain responsibilities and must conduct themselves in accordance with these terms and applicable laws.",
      subsections: [
        {
          title: "Client Obligations",
          items: [
            "Provide accurate and complete project requirements and information",
            "Respond promptly to requests for feedback and approvals",
            "Provide necessary access to systems, accounts, and resources",
            "Pay invoices according to agreed payment terms",
            "Maintain confidentiality of login credentials and sensitive information"
          ]
        },
        {
          title: "Prohibited Uses",
          items: [
            "Using services for illegal activities or to violate laws",
            "Developing applications that infringe intellectual property rights",
            "Creating content that is defamatory, obscene, or harmful",
            "Attempting to gain unauthorized access to our systems",
            "Reverse engineering or copying our proprietary methods"
          ]
        },
        {
          title: "Content and Data",
          items: [
            "You retain ownership of your content and data",
            "You grant us license to use your content for service provision",
            "You are responsible for backing up your data",
            "You must ensure your content complies with applicable laws"
          ]
        }
      ]
    }
  },
  {
    id: "payment-terms",
    title: "Payment Terms and Pricing",
    icon: CreditCard,
    content: {
      intro: "Payment terms are established in individual project agreements and invoices. All fees are due according to the specified payment schedule.",
      subsections: [
        {
          title: "Pricing and Invoicing",
          items: [
            "Project pricing is specified in individual contracts or proposals",
            "Invoices are sent according to agreed payment milestones",
            "All prices are in USD unless otherwise specified",
            "Additional work outside scope requires written approval"
          ]
        },
        {
          title: "Payment Methods and Terms",
          items: [
            "Payment is due within 30 days of invoice date unless otherwise agreed",
            "Accepted payment methods include bank transfer, check, and approved credit cards",
            "Late payments may incur interest charges as specified in contracts",
            "Disputed charges must be reported within 10 days of invoice receipt"
          ]
        },
        {
          title: "Refunds and Cancellations",
          items: [
            "Refund policies are specified in individual project agreements",
            "Work completed and delivered is generally non-refundable",
            "Cancellation terms vary by project and are outlined in contracts",
            "Unused deposits may be refunded at our discretion"
          ]
        }
      ]
    }
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Rights",
    icon: Shield,
    content: {
      intro: "Intellectual property rights related to our services are governed by the specific terms of each project agreement and applicable law.",
      subsections: [
        {
          title: "Ownership of Deliverables",
          items: [
            "Client owns custom code and content developed specifically for their project",
            "Ownership transfer occurs upon full payment of all fees",
            "Third-party components and libraries retain their original licenses",
            "We retain rights to general methodologies and know-how"
          ]
        },
        {
          title: "Our Intellectual Property",
          items: [
            "We retain ownership of our proprietary tools, frameworks, and methods",
            "Our trademarks, logos, and brand materials remain our property",
            "Pre-existing intellectual property is not transferred to clients",
            "General knowledge and experience gained cannot be restricted"
          ]
        },
        {
          title: "License Grants",
          items: [
            "We grant you a license to use our services as intended",
            "You grant us license to use your materials for service provision",
            "Open source components are governed by their respective licenses",
            "Portfolio and case study rights may be negotiated separately"
          ]
        }
      ]
    }
  },
  {
    id: "confidentiality",
    title: "Confidentiality and Non-Disclosure",
    icon: Scale,
    content: {
      intro: "We maintain strict confidentiality regarding client information and expect the same regarding our proprietary business information.",
      subsections: [
        {
          title: "Mutual Confidentiality",
          items: [
            "Both parties agree to protect confidential information shared during projects",
            "Confidential information includes business plans, technical specifications, and proprietary data",
            "Confidentiality obligations survive termination of the service agreement",
            "Exceptions include publicly available information and legal requirements"
          ]
        },
        {
          title: "Data Security",
          items: [
            "We implement reasonable security measures to protect client data",
            "Clients are responsible for securing their own systems and credentials",
            "Data breaches will be reported according to applicable legal requirements",
            "Security requirements may be specified in individual project agreements"
          ]
        }
      ]
    }
  },
  {
    id: "warranties-disclaimers",
    title: "Warranties and Disclaimers",
    icon: AlertTriangle,
    content: {
      intro: "We provide services with professional care and skill, but certain warranties are disclaimed as permitted by law.",
      subsections: [
        {
          title: "Service Warranties",
          items: [
            "We warrant that services will be performed with professional skill and care",
            "We warrant that we have the right to provide the agreed services",
            "Custom software will substantially conform to agreed specifications",
            "We will correct defects in our work at no additional charge for 90 days"
          ]
        },
        {
          title: "Disclaimers",
          items: [
            "Services are provided 'as is' except for express warranties",
            "We disclaim warranties of merchantability and fitness for a particular purpose",
            "We do not warrant that services will be uninterrupted or error-free",
            "Third-party services and components are provided without warranty"
          ]
        },
        {
          title: "Limitation of Liability",
          items: [
            "Our liability is limited to the total amount paid for services",
            "We are not liable for indirect, incidental, or consequential damages",
            "Some jurisdictions may not allow these limitations",
            "These limitations apply to all claims and causes of action"
          ]
        }
      ]
    }
  },
  {
    id: "termination",
    title: "Termination of Services",
    icon: Clock,
    content: {
      intro: "Either party may terminate service agreements under certain conditions, subject to the specific terms of individual contracts.",
      subsections: [
        {
          title: "Termination Rights",
          items: [
            "Either party may terminate with written notice as specified in contracts",
            "We may terminate immediately for non-payment or breach of terms",
            "Clients may terminate for convenience subject to cancellation terms",
            "Completed work and payments are non-refundable unless otherwise agreed"
          ]
        },
        {
          title: "Effect of Termination",
          items: [
            "All unpaid amounts become immediately due upon termination",
            "We will deliver completed work upon receipt of all payments",
            "Confidentiality obligations survive termination",
            "Each party retains its pre-existing intellectual property rights"
          ]
        }
      ]
    }
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution",
    icon: Scale,
    content: {
      intro: "We encourage resolving disputes through direct communication, but formal dispute resolution procedures are available when needed.",
      subsections: [
        {
          title: "Informal Resolution",
          items: [
            "We encourage good faith efforts to resolve disputes directly",
            "Initial contact should be made to our management team",
            "We commit to responding to dispute notices within 10 business days",
            "Many disputes can be resolved through clarification and discussion"
          ]
        },
        {
          title: "Formal Procedures",
          items: [
            "Unresolved disputes may be subject to binding arbitration",
            "Governing law and jurisdiction are specified in individual contracts",
            "Each party bears its own legal costs unless otherwise awarded",
            "Injunctive relief may be sought in appropriate circumstances"
          ]
        }
      ]
    }
  },
  {
    id: "general-provisions",
    title: "General Provisions",
    icon: FileText,
    content: {
      intro: "These general provisions apply to all aspects of our service relationship and supplement the specific terms of individual project agreements.",
      subsections: [
        {
          title: "Entire Agreement",
          items: [
            "These terms, together with project contracts, constitute the entire agreement",
            "Previous negotiations and understandings are superseded",
            "Modifications must be in writing and signed by both parties",
            "If any provision is unenforceable, the remainder remains in effect"
          ]
        },
        {
          title: "Force Majeure",
          items: [
            "Neither party is liable for delays caused by circumstances beyond control",
            "Force majeure includes natural disasters, government actions, and pandemics",
            "Affected party must provide prompt notice of force majeure conditions",
            "Performance resumes when conditions permit"
          ]
        },
        {
          title: "Updates to Terms",
          items: [
            "We may update these terms from time to time with notice",
            "Material changes will be communicated via email or website notice",
            "Continued use of services constitutes acceptance of updated terms",
            "Individual project contracts are not affected by general term updates"
          ]
        }
      ]
    }
  },
  {
    id: "contact-information",
    title: "Contact Information",
    icon: Mail,
    content: {
      intro: "For questions about these terms or to report violations, please contact us using the information below.",
      subsections: [
        {
          title: "Legal and Terms Inquiries",
          items: [
            "Email: legal@limesoftware.com",
            "Phone: +1 (555) 123-4567",
            "Response time: Within 5 business days",
            "Available for terms-related questions worldwide"
          ]
        },
        {
          title: "Dispute Notifications",
          items: [
            "Formal disputes must be submitted in writing",
            "Include detailed description of the issue and desired resolution",
            "Reference specific contract or project if applicable",
            "Allow reasonable time for investigation and response"
          ]
        }
      ]
    }
  }
]

export function TermsContent() {
  const [activeSection, setActiveSection] = useState(sections[0].id)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <Card className="p-6">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-lg">Terms Outline</CardTitle>
                </CardHeader>
                <nav className="space-y-2">
                  {sections.map((section, index) => {
                    const Icon = section.icon
                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                          activeSection === section.id
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm font-medium truncate">{section.title}</span>
                        <ChevronRight className="h-3 w-3 ml-auto flex-shrink-0" />
                      </button>
                    )
                  })}
                </nav>

                {/* Contact Card */}
                <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-2">Legal Questions?</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Contact our legal team for clarification
                  </p>
                  <Button size="sm" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Legal Inquiry
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-16">
              {sections.map((section, index) => {
                const Icon = section.icon
                return (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <Card className="overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl">{section.title}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-8">
                        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                          {section.content.intro}
                        </p>

                        <div className="space-y-8">
                          {section.content.subsections.map((subsection, subIndex) => (
                            <div key={subIndex}>
                              <h4 className="text-xl font-semibold text-foreground mb-4">
                                {subsection.title}
                              </h4>
                              <ul className="space-y-3">
                                {subsection.items.map((item, itemIndex) => (
                                  <li key={itemIndex} className="flex items-start gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                                    <span className="text-muted-foreground">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-16 p-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl text-center"
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Questions About These Terms?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're here to help clarify any questions about our terms of service. 
                Contact our legal team for assistance with contract or terms-related inquiries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="group">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Legal Team
                </Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call for Questions
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}