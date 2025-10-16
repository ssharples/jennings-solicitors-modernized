"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  {
    label: "Services",
    submenu: [
      { href: "/services/family-law", label: "Family Law & Divorce" },
      { href: "/services/wills-probate", label: "Wills & Probate" },
      { href: "/services/conveyancing", label: "Conveyancing" },
      { href: "/services/personal-injury", label: "Personal Injury" },
      { href: "/services/employment", label: "Employment Law" },
    ],
  },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-6">
        {navItems.map((item, index) => (
          <div key={index} className="relative group">
            {item.submenu ? (
              <div className="relative">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-jennings-gray hover:text-jennings-blue transition-colors"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {servicesOpen && (
                  <div
                    className="absolute left-0 top-full pt-2 w-56 z-50"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="bg-white rounded-lg shadow-lg border py-2">
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-jennings-gray hover:bg-gray-50 hover:text-jennings-blue transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={item.href}
                className="text-sm font-medium text-jennings-gray hover:text-jennings-blue transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? (
          <X className="h-6 w-6 text-jennings-gray" />
        ) : (
          <Menu className="h-6 w-6 text-jennings-gray" />
        )}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b shadow-lg">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item, index) => (
              <div key={index}>
                {item.submenu ? (
                  <div>
                    <div className="text-sm font-medium text-jennings-gray py-2">
                      {item.label}
                    </div>
                    {item.submenu.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subItem.href}
                        className="block pl-4 py-2 text-sm text-jennings-gray hover:text-jennings-blue"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-2 text-sm font-medium text-jennings-gray hover:text-jennings-blue"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link href="/contact" className="mt-2">
              <Button className="w-full bg-jennings-gray hover:bg-jennings-gray/90">
                Contact Us
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
