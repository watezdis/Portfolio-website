import { Award } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS, SKILL_GROUPS } from '../data/portfolio';

export function CertificationsAndSkills() {
  return (
    <motion.section
      id="credentials"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto border-t border-[#161922]/10 dark:border-white/10"
    >
      <div className="mb-12">
        <p className="text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] mb-2">
          Credentials &amp; Expertise
        </p>
        <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-tight leading-[1.15] text-[#17324D] dark:text-[#F1F5F9]">
          Qualifications &amp; Expertise
        </h2>
      </div>

      {/* Three Visually Distinct Expertise Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {SKILL_GROUPS.map((group, groupIndex) => (
          <div
            key={group.id}
            className="rounded-xl border border-[#161922]/10 dark:border-white/10 bg-[#FCFCFA]/95 dark:bg-[#101A29]/90 p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-200 hover:border-[#0F766E]/35 dark:hover:border-[#2DD4BF]/35 hover:shadow-[var(--glow-hover-shadow)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#161922]/10 dark:border-white/10">
                <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-tight text-[#17324D] dark:text-[#F1F5F9]">
                  {group.domain}
                </h3>
                <span className="text-[13px] font-normal tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                  0{groupIndex + 1}
                </span>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14.5px] sm:text-[15.5px] font-normal leading-[1.65] text-[#3F4451] dark:text-[#C8CDD6]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-px bg-[#0F766E] dark:bg-[#5EEAD4] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="pt-12 border-t border-[#161922]/10 dark:border-white/10">
        <h3 className="text-[19px] sm:text-[20px] font-semibold tracking-tight text-[#17324D] dark:text-[#F1F5F9] mb-6">
          Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <motion.article
              key={cert.id}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-[#161922]/10 dark:border-white/10 bg-[#FCFCFA]/95 dark:bg-[#101A29]/90 p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-200 hover:border-[#0F766E]/40 dark:hover:border-[#2DD4BF]/40 hover:shadow-[var(--glow-hover-shadow)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-[19px] sm:text-[20px] font-semibold tracking-tight leading-[1.35] text-[#17324D] dark:text-[#F1F5F9]">
                    {cert.title}
                  </h4>
                  <Award
                    className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4] shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-1.5">
                  {cert.issuer}
                </p>
              </div>
              <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.7] text-[#3F4451] dark:text-[#C8CDD6] mt-4">
                {cert.focus}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
