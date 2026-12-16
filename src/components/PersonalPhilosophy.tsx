import { motion } from 'motion/react';
import { PHILOSOPHY } from '../data/portfolio';

export function PersonalPhilosophy() {
  return (
    <motion.section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 sm:py-16 px-5 sm:px-8 max-w-6xl mx-auto border-t border-[#161922]/10 dark:border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-2xl border border-[#161922]/10 dark:border-white/10 bg-[#FCFCFA]/85 dark:bg-[#101A29]/80 px-6 sm:px-10 py-8 sm:py-10 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
          {/* Subtle top-left accent wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#0F766E]/[0.05] dark:bg-[#2DD4BF]/[0.06] blur-3xl"
          />

          <div className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-7">
            {/* Minimal Growth & Quotation Emblem */}
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-xl border border-[#0F766E]/20 dark:border-[#2DD4BF]/25 bg-[#0F766E]/[0.07] dark:bg-[#2DD4BF]/[0.08] text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 mt-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
              >
                <path
                  d="M6.5 18.5C9.5 14 12.5 10.5 17.5 6.5"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M13.5 6.5H17.5V10.5"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.2 13.4C7.5 13.2 6.5 11.2 6.8 8.8C9.2 8.8 10.4 10.8 10.2 13.4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-3">
                <h2
                  id="philosophy-heading"
                  className="text-[13px] font-medium tracking-wide text-[#17324D] dark:text-[#F1F5F9]"
                >
                  {PHILOSOPHY.title}
                </h2>
                <span aria-hidden="true" className="w-6 h-px bg-[#0F766E]/60 dark:bg-[#2DD4BF]/60" />
              </div>

              <blockquote className="relative">
                <span
                  aria-hidden="true"
                  className="font-serif text-3xl sm:text-4xl leading-none text-[#0F766E]/45 dark:text-[#2DD4BF]/45 select-none mr-1.5 align-top"
                >
                  &ldquo;
                </span>
                <p className="inline font-serif italic text-[1.35rem] sm:text-[1.65rem] lg:text-[1.8rem] font-normal leading-[1.42] tracking-tight text-[#17324D] dark:text-[#F1F5F9]">
                  {PHILOSOPHY.quote}
                </p>
                <span
                  aria-hidden="true"
                  className="font-serif text-3xl sm:text-4xl leading-none text-[#0F766E]/45 dark:text-[#2DD4BF]/45 select-none ml-1 align-bottom"
                >
                  &rdquo;
                </span>
              </blockquote>

              <p className="mt-4 text-[13.5px] sm:text-[14.5px] font-normal leading-relaxed text-[#5C6270] dark:text-[#9CA3AF]">
                {PHILOSOPHY.context}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
