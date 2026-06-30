"use client";

import { useRef, useMemo } from "react";
import { useScroll, useTransform, motion, type MotionValue } from "framer-motion";
import { useLanguage } from "@/components/language-context";

/* ---------- helpers ---------- */

type Highlight = { start: number; end: number; className: string };
type Paragraph = { words: string[]; highlights?: Highlight[] };

function toWords(text: string): string[] {
  return text.split(/(\s+)/).filter((w) => w.length > 0);
}

/* ---------- WordReveal component ---------- */
function WordReveal({
  word,
  index,
  total,
  progress,
  highlight,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight?: string;
}) {
  const start = total > 1 ? (index / (total - 1)) * 0.75 : 0;
  const end = Math.min(start + 0.45, 1);

  const opacity = useTransform(progress, [start, end], [0.12, 1]);

  if (/^\s+$/.test(word)) return <span>{word}</span>;

  return (
    <motion.span style={{ opacity }} className={highlight}>
      {word}
    </motion.span>
  );
}

/* ---------- ParagraphReveal component ---------- */
function ParagraphReveal({
  text,
  highlights = [],
  progress,
}: {
  text: string;
  highlights?: Highlight[];
  progress: MotionValue<number>;
}) {
  const words = useMemo(() => toWords(text), [text]);

  const wordIndexMap = useMemo(() => {
    const map: number[] = [];
    let counter = 0;
    words.forEach((w) => {
      if (/^\s+$/.test(w)) {
        map.push(-1);
      } else {
        map.push(counter);
        counter++;
      }
    });
    return map;
  }, [words]);

  const nonWhitespaceCount = useMemo(
    () => wordIndexMap.filter((i) => i >= 0).length,
    [wordIndexMap]
  );

  return (
    <p className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed">
      {words.map((word, i) => {
        const wordIdx = wordIndexMap[i];
        if (wordIdx < 0) return <span key={i}>{word}</span>;

        const hl = highlights.find((h) => wordIdx >= h.start && wordIdx < h.end);

        return (
          <WordReveal
            key={i}
            word={word}
            index={wordIdx}
            total={nonWhitespaceCount}
            progress={progress}
            highlight={hl?.className}
          />
        );
      })}
    </p>
  );
}

/* ---------- Main component ---------- */

export function PricingSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0.94]);

  const contentY = useTransform(scrollYProgress, [0, 1], ["10%", "-6%"]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.45, 0.9],
    [0, 0, 1, 1]
  );

  const hintOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);

  const para1Progress = useTransform(scrollYProgress, [0.2, 0.52], [0, 1]);
  const para2Progress = useTransform(scrollYProgress, [0.45, 0.78], [0, 1]);
  const para3Progress = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

  return (
    <section id="quem-somos" ref={sectionRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        {/* Background image layer */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ scale: imageScale, opacity: imageOpacity, y: imageY }}
        >
          <img loading="lazy"
            src="/images/equipe.webp"
            alt="Equipe Connect"
            className="w-full h-full object-cover object-[25%_50%] md:object-center"
          />
        </motion.div>

        {/* Darkening overlay */}
        <motion.div
          className="absolute inset-0 z-[1] bg-black"
          style={{ opacity: overlayOpacity }}
        />

        {/* Subtle grid texture */}
        <div className="absolute inset-0 z-[2] opacity-[0.03] pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        {/* Content layer */}
        <motion.div
          className="relative z-10 w-full max-w-[1100px] mx-auto px-6 lg:px-12"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {/* Eyebrow */}
          <div className="mb-6 lg:mb-8">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-[#10e3dc]/80">
              <span className="w-12 h-px bg-[#10e3dc]/40" />
              {t.quemSomos.eyebrow}
            </span>
          </div>

          {/* Main headline — simple Fade-in Up */}
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[88px] font-display tracking-tight leading-[0.98] text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.quemSomos.title1}
            <br />
            <span className="text-[#10e3dc]">{t.quemSomos.title2}</span>
          </motion.h2>

          {/* Body text — Text Reveal por palavras, sincronizado ao scroll */}
          <div className="mt-8 lg:mt-12 max-w-3xl space-y-5 lg:space-y-6">
            <ParagraphReveal
              text={t.quemSomos.paragraphs[0]}
              highlights={[{ start: 0, end: 4, className: "text-white font-medium" }]}
              progress={para1Progress}
            />
            <ParagraphReveal
              text={t.quemSomos.paragraphs[1]}
              highlights={[{ start: 3, end: 19, className: "text-white font-medium" }]}
              progress={para2Progress}
            />
            <ParagraphReveal
              text={t.quemSomos.paragraphs[2]}
              highlights={[
                { start: 15, end: 19, className: "text-[#10e3dc] font-medium" },
              ]}
              progress={para3Progress}
            />
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
          style={{ opacity: hintOpacity }}
        >
          <span className="text-xs font-mono uppercase tracking-widest">
            {t.quemSomos.scrollHint}
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
