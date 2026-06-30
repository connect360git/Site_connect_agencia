"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/components/constants";

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
}) {
  return (
    <div className="group rounded-2xl border border-foreground/10 hover:border-[#10e3dc]/30 transition-colors duration-300 bg-[#0c1018] p-5 sm:p-6 flex flex-col gap-4">
      <Quote className="w-6 h-6 text-[#10e3dc]/50" />
      <p className="text-sm sm:text-base text-foreground/80 leading-relaxed flex-1">
        {testimonial.text}
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-foreground/10">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover border border-foreground/10"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {testimonial.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
        <span className="text-xs text-[#10e3dc] font-mono whitespace-nowrap">
          {testimonial.location}
        </span>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const columns: (typeof TESTIMONIALS)[number][][] = [
    [TESTIMONIALS[0], TESTIMONIALS[3], TESTIMONIALS[6]],
    [TESTIMONIALS[1], TESTIMONIALS[4], TESTIMONIALS[7]],
    [TESTIMONIALS[2], TESTIMONIALS[5], TESTIMONIALS[8]],
  ];

  return (
    <section id="depoimentos" className="relative py-4 sm:py-6 lg:py-8">
      {/* Trust badge */}
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="flex -space-x-2">
          {TESTIMONIALS.slice(0, 4).map((t) => (
            <img
              key={t.name}
              src={t.avatar}
              alt={t.name}
              loading="lazy"
              className="w-8 h-8 rounded-full border-2 border-background object-cover"
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-[#10e3dc] text-[#10e3dc]"
            />
          ))}
        </div>
        <span className="text-sm text-muted-foreground font-mono">
          5.0/5 • 150+ reviews
        </span>
      </div>

      {/* Three columns of cards with alternating scroll animations */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden"
        style={{
          maxHeight: "700px",
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="overflow-hidden">
            <div
              className="flex flex-col gap-4"
              style={{
                animation: `${
                  colIdx === 1 ? "scrollDown" : "scrollUp"
                } 25s linear infinite`,
              }}
            >
              {[...column, ...column].map((t, idx) => (
                <TestimonialCard
                  key={`${t.name}-${idx}`}
                  testimonial={t}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
