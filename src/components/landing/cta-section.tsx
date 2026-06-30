"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, Phone, Calendar } from "lucide-react";
import { useLanguage } from "@/components/language-context";

export function CtaSection() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-[84px] lg:py-[104px] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#10e3dc]/[0.06] blur-[120px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#10e3dc]/[0.04] blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative border border-[#10e3dc]/20 bg-[#10e3dc]/[0.02] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onMouseMove={handleMouseMove}
        >
          <div
            className="absolute inset-0 opacity-30 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(16,227,220,0.12), transparent 50%)`,
            }}
          />

          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative z-10 px-6 lg:px-12 py-10 lg:py-14">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: text content */}
              <div className="lg:col-span-7">
                <div className="mb-5 lg:mb-6">
                  <span className="inline-flex items-center gap-3 text-sm font-mono text-[#10e3dc]/80">
                    <span className="w-12 h-px bg-[#10e3dc]/40" />
                    {t.cta.eyebrow}
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-[64px] font-display tracking-tight leading-[0.98] mb-6 max-w-3xl">
                  {t.cta.title1}
                  <br />
                  {t.cta.title2}{" "}
                  <span className="text-[#10e3dc]">{t.cta.title3}</span>
                </h2>

                <p className="text-base lg:text-lg text-muted-foreground mb-9 leading-relaxed max-w-xl">
                  {t.cta.description}
                </p>

                <div className="flex flex-col sm:flex-row items-start gap-3 mb-8">
                  <a
                    href="https://wa.me/5551994586458"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 bg-[#10e3dc] hover:bg-[#0ec9cd] text-background font-medium px-6 h-12 text-sm rounded-full transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.cta.button1}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    href="#contato"
                    className="group inline-flex items-center justify-center gap-2 border border-foreground/20 hover:border-[#10e3dc]/50 hover:bg-[#10e3dc]/[0.03] text-foreground px-6 h-12 text-sm rounded-full transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    {t.cta.button2}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-foreground/10">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="w-3.5 h-3.5 text-[#10e3dc]" />
                    <span>{t.cta.trust[0]}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10e3dc] animate-pulse" />
                    <span>{t.cta.trust[1]}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10e3dc]" />
                    <span>{t.cta.trust[2]}</span>
                  </div>
                </div>
              </div>

              {/* Right: parceria image */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#10e3dc]/[0.08] blur-[60px] rounded-full" />
                  <img loading="lazy"
                    src="/images/parcerias.webp"
                    alt="Parceria Connect"
                    className="relative w-full max-w-[360px] lg:max-w-[420px] h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-20 h-20 border-b border-l border-[#10e3dc]/20" />
          <div className="absolute bottom-0 left-0 w-20 h-20 border-t border-r border-[#10e3dc]/20" />
        </div>
      </div>
    </section>
  );
}
