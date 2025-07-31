"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full px-4 py-4 md:px-6 lg:px-8">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">C</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">Cluely</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/use-cases" className="text-gray-700 hover:text-gray-900 transition-colors">
            Use cases
          </Link>
          <Link href="/pricing" className="text-gray-700 hover:text-gray-900 transition-colors">
            Pricing
          </Link>
          <Link href="/enterprise" className="text-gray-700 hover:text-gray-900 transition-colors">
            Enterprise
          </Link>
          <Link href="/careers" className="text-gray-700 hover:text-gray-900 transition-colors">
            Careers
          </Link>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            Log in
          </Button>
          <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6">Sign up →</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
          <div className="flex flex-col space-y-4 pt-4">
            <Link href="/use-cases" className="text-gray-700 hover:text-gray-900 transition-colors">
              Use cases
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="/enterprise" className="text-gray-700 hover:text-gray-900 transition-colors">
              Enterprise
            </Link>
            <Link href="/careers" className="text-gray-700 hover:text-gray-900 transition-colors">
              Careers
            </Link>
            <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
              <Button variant="ghost" className="justify-start text-gray-700 hover:text-gray-900">
                Log in
              </Button>
              <Button className="bg-black text-white hover:bg-gray-800 rounded-full">Sign up →</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
