"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const servicesItems = [
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/mobile-apps", label: "Mobile Apps" },
  { href: "/services/ecommerce", label: "E-commerce" },
  { href: "/services/custom-software", label: "Custom Software" },
  { href: "/services/ui-ux-design", label: "UI/UX Design" },
  { href: "/services/business-automation", label: "Business Automation" },
];

const toolsItems = [
  { href: "/tools/website-cost-calculator", label: "Website Cost Calculator" },
  { href: "/tools/app-cost-calculator", label: "App Cost Calculator" },
  { href: "/tools/website-audit", label: "Website Audit" },
  { href: "/tools/invoice-generator", label: "Invoice Generator" },
  { href: "/tools/qr-generator", label: "QR Generator" },
  { href: "/tools/developer", label: "Developer Tools" },
];

const resourcesItems = [
  { href: "/resources/articles", label: "Articles" },
  { href: "/resources/guides", label: "Guides" },
  { href: "/resources/templates", label: "Templates" },
  { href: "/resources/case-studies", label: "Case Studies" },
  { href: "/resources/downloads", label: "Free Downloads" },
];

export function Navbar() {
  const t = useTranslations();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/services", label: t("nav.services"), dropdown: servicesItems },
    { href: "/work", label: t("nav.work") },
    { href: "/tools", label: t("nav.tools"), dropdown: toolsItems },
    { href: "/resources", label: t("nav.resources"), dropdown: resourcesItems },
    { href: "/learn", label: t("nav.learn") },
    { href: "/jobs", label: t("nav.jobs") },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">
                  F
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="font-semibold text-lg leading-tight">
                  {t("brand.name")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t("brand.tagline")}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative">
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === link.label ? null : link.label,
                          )
                        }
                        className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                      >
                        {link.label}
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg p-2 z-50"
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Language Switcher */}
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <Link
                  href="/so"
                  className="text-muted-foreground hover:text-foreground"
                >
                  SO
                </Link>
                <span className="text-muted-foreground">|</span>
                <Link
                  href="/en"
                  className="text-muted-foreground hover:text-foreground"
                >
                  EN
                </Link>
              </div>

              {/* CTA Button */}
              <Button size="sm" className="hidden sm:inline-flex">
                {t("hero.cta_primary")} →
              </Button>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-0 left-0 right-0 z-40 bg-background border-b border-border lg:hidden overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 pt-20">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-3 text-base text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border mt-2">
                  <div className="flex items-center gap-4 px-3 py-2">
                    <Link href="/so" className="text-sm text-muted-foreground">
                      SO
                    </Link>
                    <Link href="/en" className="text-sm text-muted-foreground">
                      EN
                    </Link>
                  </div>
                  <Button
                    className="w-full mt-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("hero.cta_primary")} →
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
