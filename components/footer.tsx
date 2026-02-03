"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Phone, MapPin, Mail } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { href: "#hero", label: t("nav.home") },
    { href: "#about", label: t("nav.about") },
    { href: "#products", label: t("nav.products") },
    { href: "#contact", label: t("nav.contact") },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 lg:px-8 py-10 lg:py-14">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/images/logo.jpg"
              alt="Aman Al-Ghad"
              className="h-16 w-auto mb-6" 
            />
            <p className="text-background/60 max-w-sm leading-relaxed text-sm lg:text-base">
              {t("footer.desc")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            {/* CHANGED: Text color to #FD820A */}
            <h4 className="font-semibold text-[#FD820A] mb-6 text-lg">{t("footer.quick_links")}</h4>
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  // CHANGED: Hover color to #FD820A
                  className="block text-background/60 hover:text-[#FD820A] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            {/* CHANGED: Text color to #FD820A */}
            <h4 className="font-semibold text-[#FD820A] mb-6 text-lg">{t("contact.address_title")}</h4>
            
            <div className="space-y-4 text-background/60 text-sm">
              
              {/* Address Item */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1 text-background/40" />
                <p>{t("contact.address")}</p>
              </div>

              {/* Phone Item */}
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-background/40" />
                <p>
                  <span dir="ltr" className="block">
                    +218 91 0340420
                  </span>
                </p>
              </div>

              {/* Email Item */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-background/40" />
                <p>info@amanalghad.ly</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-8">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/AmanAlgad"
                target="_blank"
                rel="noopener noreferrer"
                // CHANGED: Added hover:text-[#FD820A]
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 hover:text-[#FD820A] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com/yourusername" 
                target="_blank"
                rel="noopener noreferrer"
                // CHANGED: Added hover:text-[#FD820A]
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 hover:text-[#FD820A] flex items-center justify-center transition-colors"
                aria-label="X"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="#"
                // CHANGED: Added hover:text-[#FD820A]
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 hover:text-[#FD820A] flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 text-center text-background/40 text-sm">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  )
}