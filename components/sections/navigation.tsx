"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { cn } from "@/lib/utils"

const navigation = [
  {
    name: "Services",
    href: "/services",
    megaMenu: [
      {
        category: "Development",
        items: [
          { name: "Web Development", href: "/services", description: "Custom websites & web apps" },
          { name: "Mobile Development", href: "/services", description: "iOS, Android, Cross-platform" },
          { name: "E-commerce", href: "/services", description: "Online stores & platforms" },
        ]
      },
      {
        category: "Design",
        items: [
          { name: "UI/UX Design", href: "/services", description: "User experience design" },
          { name: "Branding", href: "/services", description: "Brand identity & strategy" },
          { name: "Prototyping", href: "/services", description: "Interactive prototypes" },
        ]
      },
      {
        category: "Strategy",
        items: [
          { name: "Digital Strategy", href: "/services", description: "SEO, Analytics, Performance" },
          { name: "Consulting", href: "/services", description: "Technical consulting" },
        ]
      }
    ]
  },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-gradient-to-r from-secondary to-accent"></div>
            <span className="text-xl font-bold">Limesoft</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative group"
              >
                <Link
                  href={item.href}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-secondary transition-colors"
                >
                  <span>{item.name}</span>
                  {item.megaMenu && <ChevronDown className="h-4 w-4" />}
                </Link>

                {/* Mega Menu */}
                {item.megaMenu && (
                  <div className="absolute left-1/2 top-full mt-1 w-screen max-w-2xl -translate-x-1/2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="rounded-lg bg-background border border-border p-6 shadow-xl">
                    <div className="grid grid-cols-3 gap-6">
                      {item.megaMenu.map((category) => (
                        <div key={category.category}>
                          <h3 className="text-sm font-semibold text-secondary mb-3">
                            {category.category}
                          </h3>
                          <ul className="space-y-2">
                            {category.items.map((subItem) => (
                              <li key={subItem.name}>
                                <Link
                                  href={subItem.href}
                                  className="block rounded p-2 hover:bg-primary/10 hover:text-primary transition-colors"
                                >
                                  <div className="text-sm font-medium text-foreground">
                                    {subItem.name}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {subItem.description}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <ThemeToggle />
            <Button variant="secondary" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-card border-t border-border"
        >
          <div className="px-4 py-6 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-base font-medium text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button variant="secondary" className="w-full mt-4">
              Get Started
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  )
}