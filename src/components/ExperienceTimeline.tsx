import { ArrowUpRight, Calendar, ChevronDown, MapPin } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolio';

interface ExperienceTimelineProps {
  theme: 'dark' | 'light';
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  focusedExperienceId?: string | null;
}

type CategoryFilter = 'all' | ExperienceItem['category'];

const FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All Milestones' },
  { value: 'teaching', label: 'Teaching' },
  { value: 'edtech', label: 'EdTech' },
  { value: 'leadership', label: 'Leadership' },
];

export function ExperienceTimeline({
  theme,
  expandedIds,
  onToggleExpand,
  onExpandAll,
  onCollapseAll,
  focusedExperienceId,
}: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);
  const prefersReduced = useReducedMotion();

  const spineContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const visibleExperiences = useMemo(
    () => (filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((item) => item.category === filter)),
    [filter]
  );

  // Keep activeId valid when filter changes or when jumping from Command Menu
  useEffect(() => {
    if (focusedExperienceId && visibleExperiences.some((e) => e.id === focusedExperienceId)) {
      setActiveId(focusedExperienceId);
    } else if (!visibleExperiences.some((e) => e.id === activeId) && visibleExperiences[0]) {
      setActiveId(visibleExperiences[0].id);
    }
  }, [activeId, focusedExperienceId, visibleExperiences]);

  // Smooth scroll progress beam along the vertical timeline spine
  const { scrollYProgress } = useScroll({
    target: spineContainerRef,
    offset: ['start 60%', 'end 75%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Leading-edge highlight bound strictly to smoothProgress inside the clipped track
  const tipPosition = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const tipOpacity = useTransform(smoothProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0.85]);

  // Track which milestone card is closest to the editorial focal line
  useEffect(() => {
    let frameId = 0;

    const updateActiveMilestone = () => {
      const focalY = window.innerHeight * 0.42;
      let bestId = visibleExperiences[0]?.id ?? '';
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const exp of visibleExperiences) {
        const el = cardRefs.current[exp.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + Math.min(rect.height * 0.45, 140);
        const distance = Math.abs(cardCenter - focalY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = exp.id;
        }
      }

      if (bestId) {
        setActiveId((prev) => (prev === bestId ? prev : bestId));
      }
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateActiveMilestone);
    };

    updateActiveMilestone();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [visibleExperiences]);

  const activeIndex = Math.max(
    0,
    visibleExperiences.findIndex((item) => item.id === activeId)
  );
  const activeExp = visibleExperiences[activeIndex] ?? visibleExperiences[0];

  const allVisibleExpanded =
    visibleExperiences.length > 0 &&
    visibleExperiences.every((item) => expandedIds.includes(item.id));

  const formatIndex = (num: number) => String(num).padStart(2, '0');
  const progressPercent =
    visibleExperiences.length > 0
      ? ((activeIndex + 1) / visibleExperiences.length) * 100
      : 0;

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-x-clip py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto border-t border-[#161922]/10 dark:border-white/10"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
        {/* Left Column: Sticky Career Information Panel */}
        <aside
          aria-label="Career Overview progress"
          className="md:col-span-5 md:sticky md:top-24 md:self-start"
        >
          <p className="text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] mb-2">
            Career Overview
          </p>
          <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-tight leading-[1.15] text-[#17324D] dark:text-[#F1F5F9] mb-6">
            Professional Journey
          </h2>

          {/* Dynamic Changing Year Display with theme-aware breathing glow */}
          {activeExp && (
            <div className="mb-7">
              <div className="h-[76px] sm:h-[88px] flex items-center overflow-visible">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeExp.yearDisplay + activeExp.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    className="font-serif text-6xl sm:text-7xl font-medium tracking-tight leading-none tabular-nums text-[#17324D] dark:text-[#F1F5F9]"
                  >
                    <motion.span
                      key={theme}
                      className="inline-block origin-left will-change-transform"
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              scale: [1, 1.05, 1],
                              textShadow:
                                theme === 'light'
                                  ? [
                                      '0 0 0px rgba(15, 118, 110, 0)',
                                      '0 2px 16px rgba(15, 118, 110, 0.34), 0 0 26px rgba(37, 99, 235, 0.18)',
                                      '0 0 0px rgba(15, 118, 110, 0)',
                                    ]
                                  : [
                                      '0 0 0px rgba(45, 212, 191, 0)',
                                      '0 0 22px rgba(45, 212, 191, 0.44), 0 0 36px rgba(56, 189, 248, 0.24)',
                                      '0 0 0px rgba(45, 212, 191, 0)',
                                    ],
                            }
                      }
                      transition={{
                        duration: 2.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {activeExp.yearDisplay}
                    </motion.span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-2.5 flex items-center gap-2 text-[13px] font-normal text-[#5C6270] dark:text-[#9CA3AF]">
                <span>Year</span>
                <span aria-hidden="true" className="text-[#0F766E] dark:text-[#5EEAD4]">
                  ·
                </span>
                <span className="font-medium text-[#0F766E] dark:text-[#5EEAD4]">
                  {activeExp.categoryLabel}
                </span>
              </div>
            </div>
          )}

          {/* Career Progress Card */}
          {activeExp && (
            <div className="rounded-xl border border-[#161922]/10 dark:border-white/10 bg-[#FCFCFA]/90 dark:bg-[#101A29]/90 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between gap-4 text-[13px] text-[#334155] dark:text-[#CBD5E1] mb-3">
                <span>Career Progress</span>
                <span className="tabular-nums font-medium text-[#17324D] dark:text-[#F1F5F9]">
                  {formatIndex(activeIndex + 1)} / {formatIndex(visibleExperiences.length)}
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-[#161922]/10 dark:bg-white/10 overflow-hidden mb-5">
                <motion.div
                  className="h-full rounded-full bg-[linear-gradient(to_right,var(--glow-primary),var(--glow-secondary),var(--glow-highlight))]"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[12px] font-medium text-[#5C6270] dark:text-[#9CA3AF]">
                  Current Role
                </span>
                <p className="text-[15px] font-semibold text-[#17324D] dark:text-[#F1F5F9] leading-snug">
                  {activeExp.role}
                </p>
                <p className="text-[13px] font-normal text-[#334155] dark:text-[#CBD5E1]">
                  {activeExp.organization}
                </p>
              </div>
            </div>
          )}

          <p className="hidden md:block mt-4 text-[13px] font-normal text-[#5C6270] dark:text-[#9CA3AF]">
            Explore my professional journey
          </p>
        </aside>

        {/* Right Column: Filter Bar + Glowing Vertical Spine + Milestone Cards */}
        <div className="md:col-span-7">
          {/* Interactive Filter & Expand Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div
              role="group"
              aria-label="Filter career milestones"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#161922]/[0.04] dark:bg-white/[0.04] border border-[#161922]/10 dark:border-white/10"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFilter(opt.value)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] ${
                      active
                        ? 'bg-[#17324D] text-[#F8F7F3] dark:bg-[#F1F5F9] dark:text-[#0B1320] shadow-sm'
                        : 'text-[#5C6270] dark:text-[#9CA3AF] hover:text-[#17324D] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={allVisibleExpanded ? onCollapseAll : onExpandAll}
              className="px-3.5 py-1.5 text-[13px] font-medium rounded-full border border-[#161922]/12 dark:border-white/12 text-[#334155] dark:text-[#CBD5E1] hover:text-[#17324D] dark:hover:text-[#F1F5F9] hover:border-[#0F766E]/40 dark:hover:border-[#2DD4BF]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
            >
              {allVisibleExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          {/* Timeline Spine Container */}
          <div ref={spineContainerRef} className="relative pl-7 sm:pl-9">
            {/* Static background track */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3 top-3 bottom-3 w-[2px] bg-[#161922]/10 dark:bg-white/10 rounded-full"
            />

            {/* Theme-aware illuminated scroll-driven progress beam + clipped leading-edge highlight */}
            <div
              aria-hidden="true"
              className="absolute left-[5px] sm:left-[7px] top-3 bottom-3 w-3 overflow-hidden pointer-events-none"
            >
              {/* Core gradient beam with diffused outer theme-aware glow */}
              <motion.div
                style={{
                  scaleY: smoothProgress,
                  transformOrigin: 'top',
                  boxShadow: 'var(--glow-beam-shadow)',
                }}
                className="mx-auto w-[2px] h-full rounded-full bg-[linear-gradient(to_bottom,var(--glow-primary),var(--glow-secondary),var(--glow-highlight))]"
              />

              {/* Travelling leading-edge highlight clipped strictly to filled beam */}
              {!prefersReduced && (
                <motion.div
                  style={{
                    top: tipPosition,
                    opacity: tipOpacity,
                    boxShadow: 'var(--glow-tip-shadow)',
                  }}
                  className="absolute inset-x-0 mx-auto w-[3px] h-14 -translate-y-full rounded-full bg-[linear-gradient(to_bottom,transparent,var(--glow-highlight),var(--glow-primary))]"
                />
              )}
            </div>

            <div className="space-y-6">
              {visibleExperiences.map((exp) => {
                const isActive = exp.id === activeId;
                const isExpanded = expandedIds.includes(exp.id);

                return (
                  <div
                    key={exp.id}
                    id={`exp-${exp.id}`}
                    ref={(el) => {
                      cardRefs.current[exp.id] = el;
                    }}
                    className="relative scroll-mt-28"
                  >
                    {/* Timeline Node Dot with Theme-Aware Teal/Cyan Halo */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        scale: isActive ? 1.25 : exp.isCurrent ? 1.12 : 1,
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      style={
                        isActive || exp.isCurrent
                          ? { boxShadow: 'var(--glow-node-shadow)' }
                          : undefined
                      }
                      className={`absolute -left-[24px] sm:-left-[30px] top-7 w-3.5 h-3.5 rounded-full transition-all duration-200 flex items-center justify-center ${
                        isActive || exp.isCurrent
                          ? 'bg-[var(--glow-primary)]'
                          : 'bg-[#E5E3DC] dark:bg-[#243247] border border-[#161922]/20 dark:border-white/20'
                      }`}
                    >
                      {(isActive || exp.isCurrent) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white/95 dark:bg-[#0B1320]" />
                      )}
                    </motion.div>

                    {/* Milestone Card */}
                    <motion.article
                      animate={{
                        opacity: isActive || exp.isCurrent ? 1 : 0.88,
                      }}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => setActiveId(exp.id)}
                      className={`rounded-xl border bg-[#FCFCFA]/95 dark:bg-[#101A29]/90 p-6 sm:p-7 transition-all duration-200 hover:shadow-[var(--glow-hover-shadow)] ${
                        exp.isCurrent
                          ? 'border-[#0F766E]/55 dark:border-[#2DD4BF]/55 shadow-[0_0_24px_-10px_rgba(15,118,110,0.22)] dark:shadow-[0_0_28px_-10px_rgba(45,212,191,0.25)]'
                          : isActive
                            ? 'border-[#0F766E]/45 dark:border-[#2DD4BF]/45 shadow-sm shadow-black/[0.04] dark:shadow-black/25'
                            : 'border-[#161922]/10 dark:border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#0F766E]/30 dark:hover:border-[#2DD4BF]/30'
                      }`}
                    >
                      {/* Top metadata row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] font-normal mb-3">
                        <div className="flex items-center gap-1.5 tabular-nums text-[#5C6270] dark:text-[#9CA3AF]">
                          <Calendar
                            className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]"
                            aria-hidden="true"
                          />
                          <span>{exp.period}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              exp.isCurrent
                                ? 'font-medium text-[#0F766E] dark:text-[#2DD4BF]'
                                : undefined
                            }
                          >
                            {exp.duration}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          {exp.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] shadow-[0_0_8px_rgba(45,212,191,0.75)]"
                              />
                              Current
                            </span>
                          )}
                          {exp.isCurrent && (
                            <span aria-hidden="true" className="text-[#161922]/20 dark:text-white/20">
                              ·
                            </span>
                          )}
                          <span
                            className={`text-[12.5px] sm:text-[13px] font-medium ${
                              isActive || exp.isCurrent
                                ? 'text-[#0F766E] dark:text-[#5EEAD4]'
                                : 'text-[#5C6270] dark:text-[#9CA3AF]'
                            }`}
                          >
                            {exp.categoryLabel}
                          </span>
                        </div>
                      </div>

                      {/* Role & Organization */}
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[19px] sm:text-[20px] font-semibold tracking-tight leading-snug text-[#17324D] dark:text-[#F1F5F9]">
                          {exp.role}
                        </h3>
                        {exp.link && (
                          <a
                            href={exp.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0F766E] dark:text-[#5EEAD4] hover:underline whitespace-nowrap shrink-0"
                          >
                            {exp.link.label}
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <p className="text-[14px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-1">
                        {exp.organization}
                      </p>

                      {/* Summary */}
                      <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.7] text-[#3F4451] dark:text-[#C8CDD6] mt-3.5 max-w-[65ch]">
                        {exp.summary}
                      </p>

                      {/* Bottom Location & Expand Toggle */}
                      <div className="mt-5 pt-4 border-t border-[#161922]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13px] font-normal text-[#5C6270] dark:text-[#9CA3AF]">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {exp.location}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleExpand(exp.id);
                          }}
                          aria-expanded={isExpanded}
                          aria-controls={`highlights-${exp.id}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] hover:text-[#0F766E] dark:hover:text-[#5EEAD4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] rounded px-1 py-0.5"
                        >
                          <span>
                            {isExpanded
                              ? 'Hide highlights'
                              : `Key highlights (${exp.highlights.length})`}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {/* Expandable Key Highlights */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            id={`highlights-${exp.id}`}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-4 pt-3.5 border-t border-[#161922]/5 dark:border-white/5 space-y-2.5"
                          >
                            {exp.highlights.map((point, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2.5 text-[14px] sm:text-[14.5px] font-normal leading-[1.68] text-[#3F4451] dark:text-[#C8CDD6]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 w-1.5 h-px bg-[#0F766E] dark:bg-[#5EEAD4] shrink-0"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
