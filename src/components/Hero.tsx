import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { CAREER_METRICS, PROFILE } from '../data/portfolio';

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReduced, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-x-clip pt-28 sm:pt-36 pb-20 sm:pb-28 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        {/* Left editorial column */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-[15px] font-medium text-[#0F766E] dark:text-[#5EEAD4] mb-3.5"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[2.25rem] sm:text-[2.85rem] lg:text-[3.35rem] font-medium leading-[1.12] tracking-tight text-[#17324D] dark:text-[#F1F5F9] mb-6"
            style={{ textWrap: 'balance' }}
          >
            Making Biology Meaningful Through Education &amp; Technology
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] sm:text-base font-normal leading-[1.7] text-[#4B5160] dark:text-[#B4BAC4] max-w-[58ch] mb-8"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#0B1320] hover:opacity-90 hover:shadow-[var(--glow-hover-shadow)] px-6 py-3 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
            >
              <span>Explore My Experience</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#161922]/15 dark:border-white/15 bg-white/70 dark:bg-[#101A29]/75 hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 hover:bg-white dark:hover:bg-[#101A29] hover:shadow-[var(--glow-hover-shadow)] px-5 py-3 text-sm font-medium text-[#17324D] dark:text-[#F1F5F9] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Composition: 4:5 Portrait (~62%) + Vertical Career Statistics (~38%) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] gap-7 sm:gap-6 items-center">
            {/* Portrait Frame */}
            <figure className="w-full max-w-[360px] sm:max-w-none mx-auto">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-[#161922]/10 dark:border-white/10 bg-[#EDEBE4] dark:bg-[#101A29] shadow-sm">
                {!imageFailed ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} — ${PROFILE.headline}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-5xl font-medium text-[#17324D] dark:text-[#F1F5F9]">
                      SM
                    </span>
                    <span className="mt-3 text-sm font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {PROFILE.name}
                    </span>
                    <span className="mt-1 text-xs text-[#5C6270] dark:text-[#9CA3AF]">
                      {PROFILE.location}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-2 text-[12.5px] font-normal text-[#5C6270] dark:text-[#9CA3AF] px-0.5">
                <span className="font-medium text-[#17324D] dark:text-[#F1F5F9]">
                  {PROFILE.name}
                </span>
                <span>Cambridge Biology</span>
              </figcaption>
            </figure>

            {/* Vertical Column of Three Career Statistics */}
            <div className="sm:pl-5 sm:border-l border-[#161922]/10 dark:border-white/10">
              <dl className="divide-y divide-[#161922]/10 dark:divide-white/10">
                {CAREER_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`${idx === 0 ? 'pt-0 pb-5' : idx === CAREER_METRICS.length - 1 ? 'pt-5 pb-0' : 'py-5'}`}
                  >
                    <dt className="font-serif text-[2rem] sm:text-[2.125rem] font-medium leading-none tracking-tight text-[#17324D] dark:text-[#F1F5F9]">
                      <CountUpNumber target={metric.target} suffix={metric.suffix} />
                    </dt>
                    <dd className="mt-2">
                      <span className="block text-[14px] font-medium text-[#334155] dark:text-[#CBD5E1] leading-snug">
                        {metric.label}
                      </span>
                      <span className="block text-[13px] font-normal text-[#5C6270] dark:text-[#9CA3AF] mt-0.5 leading-snug">
                        {metric.context}
                      </span>
                    </dd>
                    <div
                      aria-hidden="true"
                      className="mt-3 w-6 h-[1.5px] bg-[#0F766E]/70 dark:bg-[#5EEAD4]/70"
                    />
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
