"use client";

import { ArrowUpRight, Instagram, Facebook, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/language-context";

// Hrefs preserved (keyed by column, then index) so translated labels can be paired with the same links.
const footerHrefs: Record<string, string[]> = {
  Contato: [
    "mailto:contato@connect.com.br",
    "https://wa.me/5551994586458",
    "#infra",
    "#",
  ],
  Legal: ["#", "#", "#"],
};

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/connect.agenciabr/", icon: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/ConnectMarketingEUA/", icon: Facebook },
  { name: "WhatsApp", href: "https://api.whatsapp.com/message/C2GKBHZHLXMCI1?autoload=1&app_absent=0", icon: MessageCircle },
];

export function FooterSection() {
  const { t } = useLanguage();
  const footerLinks = Object.fromEntries(
    Object.entries(t.footer.columns).map(([title, names]) => [
      title,
      names.map((name, i) => ({ name, href: footerHrefs[title]?.[i] ?? "#" })),
    ])
  );
  return (
    <footer className="relative bg-black">
      {/* Panoramic banner image */}
      <div className="relative w-full h-[340px] md:h-[420px] overflow-hidden">
        <img loading="lazy"
          src="/images/mundo-fundo.webp"
          alt="Connect — Agência de Marketing Digital"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Footer content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <a href="#" className="inline-flex items-center mb-6">
                <img loading="lazy"
                  src="/images/logo-connect.webp"
                  alt="Connect — Agência de Marketing Digital"
                  className="h-14 object-contain"
                />
              </a>

              <p className="text-white/50 leading-relaxed mb-8 max-w-xs text-sm">
                {t.footer.description}
              </p>

              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="group w-10 h-10 flex items-center justify-center border border-white/15 text-white/50 hover:border-[#10e3dc] hover:text-[#10e3dc] hover:bg-[#10e3dc]/[0.04] transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="md:col-span-1">
                <h3 className="text-sm font-medium text-white mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-white/40 hover:text-[#10e3dc] transition-colors inline-flex items-center gap-1.5 group"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>

          <div className="flex items-center gap-4 text-sm text-white/30">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10e3dc] animate-pulse" />
              {t.footer.status}
            </span>
            <span className="hidden md:inline text-white/20">•</span>
            <span className="hidden md:inline">{t.footer.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
