"use client";

import { useEffect, useState, useRef } from "react";
import { Target, Sparkles, Users, Globe, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "@/components/language-context";

const diferenciaisIcons = [Target, Sparkles, Users, Globe];

export function TestimonialsSection() {
  const { t } = useLanguage();
  const diferenciais = t.contato.diferenciais.map((d, i) => ({
    ...d,
    icon: diferenciaisIcons[i],
  }));
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    social: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSubmitError(null);

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Configuração de e-mail ausente.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Não informado",
          social: formData.social || "Não informado",
          company: formData.company || "Não informado",
          message: formData.message,
        },
        { publicKey }
      );

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", phone: "", social: "", company: "", message: "" });
      }, 4000);
    } catch (err) {
      console.error("Erro ao enviar formulário:", err);
      setSubmitError(t.contato.form.error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative py-[84px] lg:py-[104px] bg-foreground text-background overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-background/40 mb-6">
            <span className="w-12 h-px bg-background/20" />
            {t.contato.eyebrow}
          </span>
          <h2
            className={`text-5xl md:text-6xl lg:text-[88px] font-display tracking-tight leading-[0.95] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {t.contato.title1}
            <br />
            <span className="text-background/40">{t.contato.title2}</span>
          </h2>
          <p
            className={`mt-8 text-xl text-background/60 leading-relaxed max-w-2xl transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {t.contato.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Differentials list side */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {diferenciais.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group p-6 border border-background/10 hover:border-[#10e3dc]/50 hover:bg-background/[0.03] transition-all duration-500"
                  style={{
                    transitionDelay: `${idx * 80 + 200}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(1rem)",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 flex items-center justify-center border border-background/20 text-background/70 group-hover:border-[#10e3dc] group-hover:text-[#10e3dc] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-xs font-mono text-[#10e3dc] uppercase tracking-wider mb-1">
                        {item.label}
                      </span>
                      <span className="block text-base lg:text-lg text-background leading-snug">
                        {item.value}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form side */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className={`p-8 lg:p-10 border border-background/10 bg-background/[0.02] transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                  >
                    {t.contato.form.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors"
                    placeholder={t.contato.form.namePlaceholder}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                  >
                    {t.contato.form.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors"
                    placeholder={t.contato.form.emailPlaceholder}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                  >
                    {t.contato.form.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors"
                    placeholder={t.contato.form.phonePlaceholder}
                  />
                </div>
                <div>
                  <label
                    htmlFor="social"
                    className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                  >
                    {t.contato.form.social}
                  </label>
                  <input
                    id="social"
                    type="text"
                    value={formData.social}
                    onChange={(e) =>
                      setFormData({ ...formData, social: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors"
                    placeholder={t.contato.form.socialPlaceholder}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="company"
                  className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                >
                  {t.contato.form.company}
                </label>
                <input
                  id="company"
                  type="text"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors"
                  placeholder={t.contato.form.companyPlaceholder}
                />
              </div>

              <div className="mb-8">
                <label
                  htmlFor="message"
                  className="block text-xs font-mono text-background/50 uppercase tracking-wider mb-2"
                >
                  {t.contato.form.message}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-transparent border border-background/20 text-background placeholder-background/30 focus:border-[#10e3dc] focus:outline-none transition-colors resize-none"
                  placeholder={t.contato.form.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                disabled={submitted || isSending}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#10e3dc] text-background font-medium hover:bg-[#0ec9cd] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <span>{t.contato.form.sent}</span>
                ) : isSending ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                    <span>{t.contato.form.sending}</span>
                  </>
                ) : (
                  <>
                    <span>{t.contato.form.submit}</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {submitted && (
                <p className="mt-4 text-sm text-[#10e3dc]">
                  {t.contato.form.sentMessage}
                </p>
              )}

              {submitError && (
                <p className="mt-4 text-sm text-red-400">
                  ⚠ {submitError}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
