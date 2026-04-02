"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Menu, X, Search } from "lucide-react";

const navigation = [
  { name: "All Products", href: "/products" },
  { name: "Cricket", href: "/products?sport=cricket" },
  { name: "Football", href: "/products?sport=football" },
  { name: "Gym & Fitness", href: "/products?sport=gym" },
  { name: "Badminton", href: "/products?sport=badminton" },
  { name: "Running", href: "/products?sport=running" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-orange-600">SPORT</span>
            <span className="text-2xl font-bold text-gray-900">STORE</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:gap-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-orange-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/cart"
              className="relative text-gray-600 hover:text-orange-600 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </Link>
            <Link
              href="/auth/signin"
              className="hidden md:block text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors"
            >
              Sign In
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-base font-medium text-gray-700 hover:text-orange-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/auth/signin"
                className="text-base font-medium text-gray-700 hover:text-orange-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
