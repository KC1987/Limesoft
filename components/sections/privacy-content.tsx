"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { ChevronRight, Mail, Phone, Shield, Info, Users, Database, Cookie, Eye, Settings } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: Database,
    content: {
      intro: "We collect information you provide directly to us, information we obtain automatically when you use our services, and information from third parties.",
      subsections: [
        {
          title: "Personal Information",
          items: [
            "Name, email address, phone number, and company information",
            "Project requirements and specifications",
            "Communication preferences",
            "Billing and payment information"
          ]
        },
        {
          title: "Automatically Collected Information",
          items: [
            "IP address, browser type, and device information",
            "Usage data and website interaction patterns",
            "Cookies and similar tracking technologies",
            "Location information (with your consent)"
          ]
        },
        {
          title: "Third-Party Information",
          items: [
            "Information from social media platforms (if you connect accounts)",
            "Data from business partners and service providers",
            "Publicly available information for business verification"
          ]
        }
      ]
    }
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    icon: Settings,
    content: {
      intro: "We use the information we collect to provide, maintain, and improve our services, communicate with you, and comply with legal obligations.",
      subsections: [
        {
          title: "Service Provision",
          items: [
            "Deliver web development and software services",
            "Communicate about projects and provide customer support",
            "Process payments and manage billing",
            "Customize and improve our services"
          ]
        },
        {
          title: "Business Operations",
          items: [
            "Analyze usage patterns to improve our website and services",
            "Send marketing communications (with your consent)",
            "Conduct research and development",
            "Ensure security and prevent fraud"
          ]
        },
        {
          title: "Legal Compliance",
          items: [
            "Comply with applicable laws and regulations",
            "Respond to legal requests and prevent illegal activities",
            "Protect our rights and the rights of others",
            "Resolve disputes and enforce our agreements"
          ]
        }
      ]
    }
  },
  {
    id: "information-sharing",
    title: "Information Sharing and Disclosure",
    icon: Users,
    content: {
      intro: "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.",
      subsections: [
        {
          title: "Service Providers",
          items: [
            "Cloud hosting and infrastructure providers",
            "Payment processors and financial institutions",
            "Email and communication service providers",
            "Analytics and marketing platforms (with anonymized data)"
          ]
        },
        {
          title: "Legal Requirements",
          items: [
            "When required by law or legal process",
            "To protect our rights, property, or safety",
            "To investigate or prevent illegal activities",
            "In connection with business transfers or acquisitions"
          ]
        },
        {
          title: "With Your Consent",
          items: [
            "When you explicitly authorize sharing",
            "For joint marketing efforts with partners",
            "To provide integrated services you've requested",
            "For testimonials and case studies (with permission)"
          ]
        }
      ]
    }
  },
  {
    id: "data-security",
    title: "Data Security",
    icon: Shield,
    content: {
      intro: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      subsections: [
        {
          title: "Technical Safeguards",
          items: [
            "SSL/TLS encryption for data transmission",
            "Encrypted storage of sensitive information",
            "Regular security audits and vulnerability assessments",
            "Multi-factor authentication for system access"
          ]
        },
        {
          title: "Organizational Measures",
          items: [
            "Employee training on data protection principles",
            "Access controls and least privilege principles",
            "Regular backup and disaster recovery procedures",
            "Incident response and breach notification protocols"
          ]
        },
        {
          title: "Data Retention",
          items: [
            "Personal information retained only as long as necessary",
            "Regular review and deletion of outdated data",
            "Secure disposal of physical and electronic records",
            "Compliance with applicable retention requirements"
          ]
        }
      ]
    }
  },
  {
    id: "cookies-tracking",
    title: "Cookies and Tracking Technologies",
    icon: Cookie,
    content: {
      intro: "We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and provide personalized content.",
      subsections: [
        {
          title: "Types of Cookies",
          items: [
            "Essential cookies for website functionality",
            "Analytics cookies to understand usage patterns",
            "Preference cookies to remember your settings",
            "Marketing cookies for relevant advertisements"
          ]
        },
        {
          title: "Your Cookie Choices",
          items: [
            "Browser settings to block or delete cookies",
            "Opt-out tools for advertising cookies",
            "Cookie consent management on our website",
            "Impact of disabling cookies on site functionality"
          ]
        }
      ]
    }
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: Eye,
    content: {
      intro: "You have certain rights regarding your personal information, which may vary based on your location and applicable laws.",
      subsections: [
        {
          title: "Access and Portability",
          items: [
            "Request access to your personal information",
            "Obtain a copy of your data in a portable format",
            "Verify the accuracy of information we hold",
            "Understand how your information is processed"
          ]
        },
        {
          title: "Correction and Deletion",
          items: [
            "Correct inaccurate or incomplete information",
            "Request deletion of your personal information",
            "Object to certain processing activities",
            "Restrict processing in specific circumstances"
          ]
        },
        {
          title: "Communication Preferences",
          items: [
            "Unsubscribe from marketing communications",
            "Update your contact preferences",
            "Opt-out of certain data collection practices",
            "Withdraw consent for optional data processing"
          ]
        }
      ]
    }
  },
  {
    id: "international-transfers",
    title: "International Data Transfers",
    icon: Info,
    content: {
      intro: "As we work with clients worldwide, your information may be transferred to and processed in countries other than your own.",
      subsections: [
        {
          title: "Transfer Safeguards",
          items: [
            "Standard contractual clauses for data protection",
            "Adequacy decisions from relevant authorities",
            "Binding corporate rules and certification schemes",
            "Your explicit consent for specific transfers"
          ]
        }
      ]
    }
  },
  {
    id: "changes-policy",
    title: "Changes to This Policy",
    icon: Settings,
    content: {
      intro: "We may update this privacy policy from time to time to reflect changes in our practices or applicable laws.",
      subsections: [
        {
          title: "Notification Process",
          items: [
            "Email notification for material changes",
            "Website notice of policy updates",
            "Continued use constitutes acceptance",
            "Right to discontinue services if you disagree"
          ]
        }
      ]
    }
  },
  {
    id: "contact-us",
    title: "Contact Us",
    icon: Mail,
    content: {
      intro: "If you have questions about this privacy policy or our data practices, please contact us using the information below.",
      subsections: [
        {
          title: "Privacy Contact Information",
          items: [
            "Email: privacy@limesoftware.com",
            "Phone: +1 (555) 123-4567",
            "Response time: Within 30 days of receipt",
            "Available for privacy-related inquiries worldwide"
          ]
        }
      ]
    }
  }
]

export function PrivacyContent() {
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
                  <CardTitle className="text-lg">Contents</CardTitle>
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
                  <h4 className="font-semibold text-foreground mb-2">Questions?</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Contact us about privacy concerns
                  </p>
                  <Button size="sm" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Get in Touch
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
                Questions About Your Privacy?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're committed to transparency and protecting your rights. 
                Contact us anytime with privacy-related questions or concerns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="group">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Privacy Team
                </Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Us
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}