"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage, type Language } from "@/components/language-context";

const languages = [
  { code: "PT" as Language, label: "Português", flag: "🇧🇷" },
  { code: "EN" as Language, label: "English", flag: "🇺🇸" },
  { code: "ES" as Language, label: "Español", flag: "🇪🇸" },
];

export function Navigation() {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: t.nav.metodo, href: "#how-it-works" },
    { name: t.nav.servicos, href: "#security" },
    { name: t.nav.depoimentos, href: "#depoimentos" },
    { name: t.nav.sobreNos, href: "#quem-somos" },
    { name: t.nav.contato, href: "#contato" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled ? "top-4 left-4 right-4" : "top-0 left-0 right-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <img
              src="/images/logo-connect.webp"
              alt="Connect — Agência de Marketing Digital"
              className={`object-contain transition-all duration-500 ${
                isScrolled ? "h-10" : "h-12"
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm transition-colors duration-300 relative group ${
                  isScrolled ? "text-foreground/70 hover:text-foreground" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                    isScrolled ? "bg-foreground" : "bg-white"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className={`transition-all duration-500 ${
                isScrolled ? "text-xs text-foreground/70 hover:text-foreground" : "text-sm text-white/70 hover:text-white"
              }`}
            >
{t.nav.blog}
            </a>

            {/* Language Selector */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1.5 transition-all duration-500 ${
                  isScrolled ? "text-xs text-foreground/70 hover:text-foreground" : "text-sm text-white/70 hover:text-white"
                }`}
                aria-label="Selecionar idioma"
                aria-expanded={langOpen}
              >
                <Globe className="w-4 h-4" />
                <span className="font-mono">{lang}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 border border-foreground/10 bg-background/95 backdrop-blur-md shadow-2xl py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLang(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        lang === lang.code
                          ? "bg-[#10e3dc]/10 text-[#10e3dc]"
                          : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.label}</span>
                      {lang === lang.code && (
                        <span className="ml-auto text-[#10e3dc]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="https://wa.me/5551994586458"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="sm"
                className={`rounded-full transition-all duration-500 ${
                  isScrolled
                    ? "bg-foreground hover:bg-foreground/90 text-background px-4 h-8 text-xs"
                    : "bg-white hover:bg-white/90 text-black px-6"
                }`}
              >
{t.nav.ctaButton}
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors duration-500 ${
              isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-5xl font-display text-foreground hover:text-muted-foreground transition-all duration-500 ${
                  isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Language Selector Mobile */}
          <div
            className={`flex gap-2 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "250ms" : "0ms" }}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLang(lang.code)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 border text-sm transition-colors ${
                  lang === lang.code
                    ? "border-[#10e3dc] text-[#10e3dc] bg-[#10e3dc]/5"
                    : "border-foreground/10 text-foreground/60 hover:border-foreground/30"
                }`}
              >
                <span className="text-base">{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </div>

          {/* Bottom CTAs */}
          <div
            className={`flex gap-4 pt-8 border-t border-foreground/10 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
          >
            <a
              href="#"
              className="flex-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="outline"
                className="w-full rounded-full h-14 text-base"
              >
{t.nav.blog}
              </Button>
            </a>
            <a
              href="https://wa.me/5551994586458"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                className="w-full bg-foreground text-background rounded-full h-14 text-base"
              >
{t.nav.ctaButton}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
