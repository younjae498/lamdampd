"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { COMPANY_INFO, NAVIGATION } from "@/lib/content"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"

export function SiteHeader() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-8 max-lg:px-6 max-sm:px-4">
        {/* Desktop Navigation */}
        <div className="mr-4 flex max-md:hidden">
          <Link href="/" className="mr-6 flex items-center space-x-2 pl-4">
            <div className="relative w-28 h-12 opacity-90 hover:opacity-100 transition-opacity">
              <Image
                src="/images/new-logo-v2.jpg"
                alt={COMPANY_INFO.name}
                fill
                className="object-contain object-left"
              />
            </div>
          </Link>
          <nav className="flex items-center gap-6 max-lg:gap-4 text-sm">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-foreground/80 text-foreground/60"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Logo */}
        <div className="hidden max-md:flex">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-20 h-12 opacity-90">
              <Image
                src="/images/new-logo-v2.jpg"
                alt={COMPANY_INFO.name}
                fill
                className="object-contain object-left"
              />
            </div>
          </Link>
        </div>

        {/* Right side - Theme toggle and Mobile menu */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <nav className="flex items-center gap-2">
            {/* Theme Toggle */}
            {mounted ? (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 px-0"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            ) : (
              <div className="h-8 w-8" />
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 px-0 hidden max-md:inline-flex"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="hidden max-md:block border-t">
          <nav className="container mx-auto flex flex-col gap-4 py-4 px-6 max-sm:px-4">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-foreground/80 text-foreground/60 py-2"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
